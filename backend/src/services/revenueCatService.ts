import axios from 'axios';
import { config } from '../config/env';
import { logger } from '../utils/logger';

interface RevenueCatEntitlement {
  expires_date?: string | null;
  grace_period_expires_date?: string | null;
}

interface RevenueCatSubscriberResponse {
  subscriber?: {
    entitlements?: Record<string, RevenueCatEntitlement>;
  };
}

interface CacheEntry {
  premium: boolean;
  checkedAt: number;
}

const CACHE_TTL_MS = 5 * 60_000;
const STALE_TTL_MS = 24 * 60 * 60_000;
const cache = new Map<string, CacheEntry>();
let warnedMissingKey = false;
const inFlight = new Map<string, Promise<boolean>>();
let rateLimitedUntil = 0;
let consecutive429 = 0;

function entitlementIsActive(entitlement: RevenueCatEntitlement | undefined): boolean {
  if (!entitlement) return false;

  const now = Date.now();
  const grace = entitlement.grace_period_expires_date
    ? Date.parse(entitlement.grace_period_expires_date)
    : NaN;
  if (Number.isFinite(grace) && grace > now) return true;

  if (!entitlement.expires_date) return true;
  const expiry = Date.parse(entitlement.expires_date);
  return Number.isFinite(expiry) && expiry > now;
}

export function invalidateRevenueCatCache(appUserId: string): void {
  const entry = cache.get(appUserId);
  // Preserve recently verified access during throttling; refresh negative entries.
  if (entry?.premium && Date.now() - entry.checkedAt < CACHE_TTL_MS) return;
  cache.delete(appUserId);
}

export async function isPremiumSubscriber(appUserId: string): Promise<boolean> {
  const cached = cache.get(appUserId);
  const now = Date.now();
  if (cached && now - cached.checkedAt < CACHE_TTL_MS) return cached.premium;

  if (!config.revenueCat.apiKey) {
    if (!warnedMissingKey) {
      warnedMissingKey = true;
      logger.warn(
        'REVENUECAT_SERVER_API_KEY absente : le backend ne peut pas valider Nevi Pro.'
      );
    }
    return false;
  }

  const pending = inFlight.get(appUserId);
  if (pending) return pending;
  if (now < rateLimitedUntil) return false;
  const request = fetchPremium(appUserId, cached, now);
  inFlight.set(appUserId, request);
  try { return await request; } finally {
    if (inFlight.get(appUserId) === request) inFlight.delete(appUserId);
  }
}

async function fetchPremium(appUserId: string, cached: CacheEntry | undefined, now: number): Promise<boolean> {
  try {
    const response = await axios.get<RevenueCatSubscriberResponse>(
      `https://api.revenuecat.com/v1/subscribers/${encodeURIComponent(appUserId)}`,
      {
        headers: {
          Authorization: `Bearer ${config.revenueCat.apiKey}`,
          Accept: 'application/json',
        },
        timeout: 8000,
      }
    );

    if (Date.now() >= rateLimitedUntil) consecutive429 = 0;
    const entitlement =
      response.data?.subscriber?.entitlements?.[config.revenueCat.entitlementId];
    const premium = entitlementIsActive(entitlement);
    cache.set(appUserId, { premium, checkedAt: now });
    return premium;
  } catch (error) {
    const status = axios.isAxiosError(error) ? error.response?.status : undefined;
    if (status === 429 && axios.isAxiosError(error)) {
      consecutive429 += 1;
      const header = error.response?.headers?.['retry-after'];
      const seconds = Number(header);
      const date = typeof header === 'string' ? Date.parse(header) : NaN;
      const delay = header != null && Number.isFinite(seconds) && seconds >= 0
        ? seconds * 1000 : Number.isFinite(date) ? Math.max(0, date - Date.now()) : 0;
      rateLimitedUntil = Math.max(rateLimitedUntil, Date.now() + Math.max(delay, Math.min(300_000, 15_000 * 2 ** Math.min(consecutive429 - 1, 5))));
    }
    logger.warn(
      `RevenueCat serveur indisponible${status ? ` (${status})` : ''}.`
    );

    // Une panne temporaire RevenueCat ne doit pas couper brutalement un client
    // Premium déjà vérifié récemment.
    if (cached && now - cached.checkedAt < STALE_TTL_MS) return cached.premium;
    return false;
  }
}
