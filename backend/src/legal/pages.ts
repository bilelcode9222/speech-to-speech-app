import { config } from '../config/env';
import { PREMIUM_30_DAY_LIMIT, PREMIUM_DAILY_LIMIT } from '../security/accessControl';

const APPLE_EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';
const CNIL_COMPLAINT = 'https://www.cnil.fr/fr/plaintes';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function supportContact(): string {
  const email = config.supportEmail.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Le contact officiel de l’éditeur est celui publié dans la fiche App Store de Nevi et dans les informations réglementaires du fournisseur publiées par Apple.';
  }

  const safeEmail = escapeHtml(email);
  return `Contact : <a href="mailto:${safeEmail}">${safeEmail}</a>`;
}

function page(title: string, body: string): string {
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${title} — Nevi AI</title>
  <style>
    :root{color-scheme:light dark}body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;max-width:760px;margin:0 auto;padding:40px 22px;line-height:1.6}h1{font-size:34px;line-height:1.15}h2{margin-top:34px}a{color:inherit}small{opacity:.7}.card{border:1px solid color-mix(in srgb,currentColor 18%,transparent);border-radius:16px;padding:18px;margin:22px 0}.muted{opacity:.76}nav{display:flex;gap:16px;flex-wrap:wrap;margin:0 0 28px}
  </style>
</head>
<body>
  <nav><a href="/support">Support</a><a href="/privacy">Confidentialité</a><a href="/terms">Conditions</a></nav>
  <h1>${title}</h1>
  <p class="muted">Dernière mise à jour : 19 septembre 2026</p>
  ${body}
  <hr />
  <small>Nevi AI — application de traduction vocale.</small>
</body>
</html>`;
}

export function supportPage(): string {
  return page(
    'Support Nevi AI',
    `
    <p>Cette page est le point de support public de Nevi pour les utilisateurs de l’App Store.</p>

    <h2>Achats et abonnements</h2>
    <p>Les abonnements Nevi AI sont facturés et gérés par Apple. Pour restaurer un abonnement déjà acheté, ouvrez l’écran d’abonnement puis utilisez <strong>Restaurer</strong>. Pour modifier ou annuler un abonnement, utilisez les réglages Abonnements de votre compte Apple.</p>

    <h2>Problème de traduction</h2>
    <p>Vérifiez que Nevi dispose de l’autorisation Microphone, que l’appareil dispose d’une connexion Internet et que les langues source et cible sont différentes. Les enregistrements très courts ou silencieux peuvent être ignorés.</p>

    <h2>Confidentialité et données</h2>
    <p>Nevi ne demande pas de compte utilisateur. Pour comprendre les données traitées, les finalités, les prestataires et vos droits, consultez la <a href="/privacy">Politique de confidentialité</a>.</p>

    <h2>Contact</h2>
    <p>${supportContact()}</p>

    <h2>Documents</h2>
    <p><a href="/terms">Conditions d’utilisation</a> · <a href="/privacy">Politique de confidentialité</a></p>
    `
  );
}

export function termsPage(): string {
  return page(
    "Conditions d'utilisation",
    `
    <p>Les présentes conditions complètent les conditions applicables à votre achat via l’App Store. En utilisant Nevi, vous acceptez également le <a href="${APPLE_EULA}">Contrat de licence utilisateur final standard d’Apple</a> lorsque celui-ci s’applique.</p>

    <h2>Abonnements Nevi AI</h2>
    <p>Le nouvel écran d’abonnement propose deux formules renouvelables automatiquement. Au 12 décembre 2026, les tarifs de l’App Store français sont les suivants :</p>
    <ul>
      <li><strong>Annuel : 49,99 € par an, avec 7 jours d’essai gratuit pour les comptes éligibles.</strong> Aucun paiement n’est prélevé au début d’un essai éligible ; le montant annuel est débité à sa fin sauf annulation dans les délais indiqués par Apple. Sans éligibilité à l’essai, le paiement intervient dès la confirmation de l’achat.</li>
      <li><strong>Hebdomadaire (nouveaux abonnements à partir du 13 décembre 2026) : 7,99 € par semaine, avec 7 jours d’essai gratuit pour les comptes éligibles.</strong> Aucun paiement n’est prélevé au début d’un essai éligible ; l’abonnement devient payant à sa fin sauf annulation dans les délais indiqués par Apple. Sans éligibilité à l’essai, le paiement intervient dès la confirmation de l’achat.</li>
    </ul>
    <p>Le prix, la devise, la durée et l’éligibilité à l’essai présentés par l’App Store avant la confirmation font foi pour votre achat et peuvent varier selon votre pays. Un éventuel équivalent par jour ou par mois est une indication de comparaison ; la facturation reste hebdomadaire ou annuelle selon la formule choisie.</p>
    <p>La formule mensuelle n’est plus proposée dans le nouvel écran d’abonnement. Les abonnements mensuels déjà actifs restent gérables et restaurables via Apple selon leurs conditions d’achat.</p>
    <p>Les abonnements sont facturés au compte Apple et se renouvellent automatiquement jusqu’à leur annulation. Pour éviter le renouvellement après un essai gratuit, Apple demande de l’annuler <strong>au moins 24 heures avant la fin de l’essai</strong>. Consultez les dates et modalités dans Réglages &gt; votre nom &gt; Abonnements et les <a href="https://support.apple.com/fr-fr/118428">instructions d’annulation d’Apple</a>. Supprimer l’application ne résilie pas l’abonnement.</p>

    <h2>Rappel de fin d’essai</h2>
    <p>Si vous autorisez les notifications, Nevi AI peut programmer un rappel sur votre appareil environ 24 heures avant la fin d’un essai actif, à partir de la date communiquée par le service d’abonnement. Ce rappel est facultatif et peut être désactivé dans les réglages de notifications de l’appareil, sans modifier votre abonnement.</p>
    <p>La réception du rappel dépend des réglages et du fonctionnement de l’appareil et ne peut pas être garantie. Le rappel n’annule pas l’abonnement et ne modifie pas les délais d’annulation d’Apple ; vérifiez la date de renouvellement dans votre compte Apple sans attendre cette notification.</p>

    <h2>Traductions vocales et limites d’usage</h2>
    <div class="card"><strong>Usage personnel raisonnable.</strong> Nevi AI permet la traduction vocale pour un usage personnel normal, dans la limite technique de <strong>${PREMIUM_DAILY_LIMIT} traductions sur toute période de 24 heures</strong> et <strong>${PREMIUM_30_DAY_LIMIT} traductions sur toute période de 30 jours</strong>. Ces limites s’appliquent aussi pendant l’essai gratuit. Une traduction correspond à une requête terminée avec succès.</div>
    <p>Ces limites servent à empêcher l’automatisation, le partage massif, la revente, l’extraction systématique et les usages susceptibles de dégrader le service pour les autres utilisateurs ou de générer des coûts anormaux.</p>

    <h2>Accès au service</h2>
    <p>Dans la nouvelle version, la traduction nécessite un abonnement actif, y compris pendant un essai gratuit éligible. L’essai est lié à un abonnement confirmé auprès d’Apple ; il ne correspond pas à une allocation de traductions utilisables sans abonnement. Les éventuelles allocations gratuites proposées par des versions antérieures restent soumises aux conditions de ces offres.</p>

    <h2>Exactitude des traductions</h2>
    <p>Nevi fournit une traduction automatique. Les résultats peuvent contenir des erreurs, omissions ou ambiguïtés. Ne vous fiez pas exclusivement à Nevi pour des situations médicales, juridiques, de sécurité ou toute décision critique sans vérification humaine appropriée.</p>

    <h2>Disponibilité</h2>
    <p>Le service dépend d’Internet, de l’App Store, de RevenueCat et de fournisseurs techniques de traitement vocal et linguistique. Une disponibilité permanente et sans erreur ne peut pas être garantie.</p>

    <h2>Utilisation interdite</h2>
    <p>Il est interdit d’utiliser Nevi pour contourner les limites techniques, automatiser massivement les requêtes, revendre l’accès au service, perturber le backend, tester des identifiants ou jetons de manière abusive, ou tenter d’accéder aux clés et infrastructures privées du service.</p>

    <h2>Restauration, gestion et remboursement</h2>
    <p>Les achats peuvent être restaurés depuis l’application. La gestion, l’annulation et les demandes de remboursement sont gérées par Apple conformément aux règles de l’App Store et à la législation applicable.</p>

    <h2>Confidentialité et support</h2>
    <p>Le traitement des données est décrit dans la <a href="/privacy">Politique de confidentialité Nevi</a>. Pour l’assistance, consultez la page <a href="/support">Support Nevi</a>.</p>
    `
  );
}

export function privacyPage(): string {
  return page(
    'Politique de confidentialité',
    `
    <p>Cette politique explique les données traitées lorsque vous utilisez Nevi. Nevi ne demande pas de création de compte, d’adresse e-mail ou de mot de passe pour utiliser l’application.</p>

    <h2>Responsable du traitement</h2>
    <p>Le responsable du traitement est l’éditeur légal de Nevi identifié dans la fiche App Store et dans les informations réglementaires du fournisseur publiées par Apple. ${supportContact()}</p>

    <h2>Données traitées</h2>
    <p><strong>Audio du microphone.</strong> Lorsque vous lancez une traduction, l’audio enregistré est transmis au backend Nevi puis au fournisseur de traitement vocal/IA configuré afin de produire la transcription, la traduction et éventuellement la voix de sortie.</p>
    <p><strong>Texte transcrit et traduit.</strong> Le texte issu de l’audio et la traduction sont traités pour fournir la fonctionnalité demandée.</p>
    <p><strong>Identifiant d’installation pseudonyme.</strong> L’application génère un identifiant technique aléatoire utilisé pour sécuriser les requêtes, appliquer les quotas, relier l’état d’abonnement et associer les événements d’utilisation d’une même installation. Il ne s’agit pas d’un compte utilisateur nominatif, mais cet identifiant permet de relier des actions entre elles : ces données ne sont donc pas présentées comme entièrement anonymes.</p>
    <p><strong>Données d’achat.</strong> RevenueCat et Apple traitent les informations nécessaires aux achats intégrés, à l’état de l’abonnement et à la restauration des achats. Nevi AI utilise le statut d’accès, le type de période (essai ou abonnement payant), les dates d’expiration et l’état de renouvellement pour activer les fonctionnalités et gérer le rappel. Nevi peut également recevoir de RevenueCat des événements d’achat, de renouvellement ou d’annulation et leurs métadonnées, notamment la formule, le prix, la devise, le pays de l’achat et les horodatages, pour suivre le fonctionnement des abonnements.</p>
    <p><strong>Données techniques.</strong> Le backend peut traiter l’adresse IP, des horodatages, codes d’erreur et mesures de latence nécessaires à la sécurité, à la prévention des abus et à la fiabilité du service.</p>
    <p><strong>Événements d’utilisation.</strong> Le service de mesure interne Nevi Pulse reçoit des événements associés à l’identifiant d’installation : ouverture de l’application, parcours de présentation, étapes de l’écran d’abonnement, formule sélectionnée, résultat d’un achat, autorisation ou refus du rappel, ainsi que des mesures techniques de traduction. Selon la version installée, ils peuvent aussi indiquer les sessions, pages consultées et temps passés au premier plan, boutons utilisés, changements de langue ou de thème, débuts et fins d’enregistrement, étapes de traitement, lecture audio et réponses aux demandes d’autorisation. Ces événements servent à comprendre l’utilisation, mesurer le parcours d’abonnement et diagnostiquer les problèmes. Les événements émis par l’application ne contiennent pas les enregistrements audio, les transcriptions ni les traductions. Les versions disposant d’une file d’envoi locale peuvent conserver jusqu’à 300 événements en attente et tenter de les renvoyer pendant sept jours au maximum, notamment après une coupure réseau.</p>

    <h2>Mesure publicitaire TikTok — ajout du 26 septembre 2026</h2>
    <p>À partir de la version 1.0.4 sur iOS, Nevi AI propose une mesure facultative de ses campagnes TikTok. Le SDK TikTok est initialisé uniquement si vous autorisez le suivi dans la demande iOS. En cas de refus ou de restriction, cette intégration ne démarre pas. Votre choix ne conditionne pas l’accès aux fonctionnalités de traduction ou à votre abonnement.</p>
    <p>Avec votre accord, TikTok reçoit des identifiants d’appareil et publicitaires (notamment IDFA et IDFV), un identifiant pseudonyme généré par son SDK, l’événement d’installation et des informations techniques telles que l’adresse IP, le modèle de l’appareil, le système, la langue et des données de diagnostic ou de performance, y compris des rapports de plantage du SDK. Ces données servent à attribuer les installations aux publicités Nevi AI, mesurer et améliorer les campagnes, et assurer le fonctionnement de la mesure. TikTok peut les rapprocher de ses propres données pour ces finalités publicitaires.</p>
    <p>Nevi AI ne transmet à cette intégration ni enregistrements vocaux, ni transcriptions, ni traductions, ni nom, adresse e-mail ou numéro de téléphone. La collecte automatique des achats, des ouvertures et de la rétention ainsi que les événements enrichis automatiques du SDK sont désactivés. Aucun événement personnalisé du parcours de traduction ou d’abonnement n’est envoyé à TikTok.</p>
    <p>Cette mesure repose sur votre consentement. Vous pouvez le retirer dans Réglages iOS → Confidentialité et sécurité → Suivi → Nevi AI ; l’intégration vérifie à nouveau l’autorisation au retour dans l’app et interrompt ses envois lorsqu’elle n’est plus accordée. Le retrait n’affecte pas les traitements déjà effectués. TikTok peut traiter ces données hors de l’Espace économique européen ; ses modalités de traitement, de conservation, de transfert et d’exercice des droits sont décrites dans sa <a href="https://www.tiktok.com/legal/page/eea/privacy-policy/fr">politique de confidentialité</a>. Vous pouvez aussi contacter Nevi AI pour toute demande relative à cette mesure.</p>

    <h2>Mesure Apple Ads et abonnements avec Postback — ajout du 31 octobre 2026</h2>
    <p>À partir de la version 1.0.8 sur iOS, Nevi AI utilise Postback, fourni par Tap &amp; Swipe, pour mesurer les installations et sessions, comprendre les performances de ses campagnes Apple Ads et relier les achats et abonnements à leur source d’acquisition. Postback agit comme prestataire de mesure pour Nevi AI. Ces données sont pseudonymes et peuvent être reliées à une même installation ; elles ne sont pas entièrement anonymes.</p>
    <p>Cette intégration traite un identifiant d’installation Postback, l’identifiant iOS du fournisseur (IDFV), l’adresse IP, un contexte géographique approximatif déduit du réseau, les dates d’installation et de session, ainsi que des informations techniques sur l’appareil et l’application : modèle, système et versions, écran, langue, région, fuseau horaire, capacités matérielles, batterie et état de la connexion. Lorsqu’Apple fournit une attribution AdServices, les informations peuvent inclure la campagne, le groupe d’annonces, le mot-clé et le pays associés à l’installation. Elle ne demande pas l’accès à la position GPS précise.</p>
    <p>L’identifiant Postback est associé au client pseudonyme RevenueCat. RevenueCat transmet à Postback les événements d’achat et d’abonnement en production et leurs métadonnées, notamment les identifiants techniques de client et de transaction, la formule, le statut, les dates, le montant, la devise et le pays lorsqu’ils sont disponibles. Cette liaison sert à mesurer les conversions et les revenus des campagnes. Aucun enregistrement vocal, transcription ou traduction n’est envoyé à Postback par cette intégration.</p>
    <p>Postback ne déclenche pas de demande d’autorisation de suivi. L’identifiant publicitaire IDFA n’est utilisé que si iOS signale une autorisation de suivi déjà accordée ; l’attribution Apple Ads via AdServices peut fonctionner sans cet identifiant. Le refus du suivi dans iOS n’arrête donc pas à lui seul la mesure des sessions ou l’attribution Apple Ads. Vous pouvez gérer l’autorisation de suivi dans Réglages iOS → Confidentialité et sécurité → Suivi.</p>
    <p>Postback indique ne pas vendre ces données ni créer de profils regroupant les utilisateurs de plusieurs clients. Ses données d’attribution sont conservées pendant la durée du compte de Nevi auprès du service, sous réserve des demandes d’effacement et des obligations applicables ; des copies techniques peuvent subsister temporairement dans les sauvegardes et journaux. Ses prestataires peuvent traiter les données hors de l’Espace économique européen, notamment aux États-Unis. Les modalités de traitement, de conservation et de transfert sont décrites dans la <a href="https://postback.sh/privacy">politique de confidentialité de Postback</a>. Pour demander l’accès, l’effacement ou la limitation des données relatives à votre installation, contactez Nevi AI à l’adresse indiquée ci-dessous ; un identifiant technique peut être nécessaire pour retrouver les données.</p>

    <h2>Rappel de fin d’essai et animations</h2>
    <p>Le rappel est une notification locale facultative, programmée sur votre appareil avec votre autorisation, à partir de la date de fin d’essai. Cette fonctionnalité ne demande pas de jeton de notification à distance et ne transmet pas de contenu audio. Le résultat de la demande d’autorisation du rappel est toutefois inclus dans les événements d’utilisation décrits ci-dessus. Vous pouvez désactiver les notifications dans les réglages de l’appareil ; ce choix n’annule pas votre abonnement.</p>
    <p>Les animations de présentation sont incluses dans l’application. Leur lecture ne filme pas votre écran et n’enregistre ni votre voix ni votre visage.</p>

    <h2>Finalités et bases légales</h2>
    <p>Le traitement de l’audio, des textes et de l’état d’abonnement est nécessaire à l’exécution du service demandé et, pour Nevi AI, à l’exécution de la relation contractuelle. Les traitements de sécurité, quotas, prévention des abus, diagnostic et fiabilité reposent sur l’intérêt légitime de l’éditeur à protéger et maintenir le service. L’accès au microphone et l’affichage du rappel dépendent de vos autorisations iOS respectives, que vous pouvez retirer à tout moment dans les réglages de l’appareil. Autoriser les notifications ne constitue pas un accord à la mesure d’utilisation.</p>

    <h2>Ce que Nevi ne demande pas</h2>
    <p>Nevi ne demande pas de compte utilisateur, nom, adresse e-mail, mot de passe, liste de contacts ni profil social pour fonctionner.</p>

    <h2>Conservation</h2>
    <p>Les fichiers audio temporaires créés sur l’appareil sont supprimés après leur lecture pour l’envoi. Le backend Nevi ne journalise pas intentionnellement le contenu audio ni les transcriptions dans ses logs applicatifs.</p>
    <p>Les événements de quota d’abonnement sont conservés au minimum pendant la fenêtre nécessaire au calcul de la limite glissante de 30 jours et peuvent ensuite être supprimés ou agrégés. Le compteur gratuit des anciennes offres et l’identifiant d’installation peuvent être conservés plus longtemps afin de prévenir les réinitialisations abusives et assurer la continuité du service.</p>
    <p>La date de fin d’essai nécessaire au rappel est enregistrée dans la notification locale. Lors d’une synchronisation de l’état d’abonnement, l’application annule un rappel encore programmé si elle constate que l’essai n’est plus actif, que son renouvellement est désactivé ou que l’autorisation de notification a été retirée. Une notification déjà affichée peut être effacée depuis le centre de notifications de l’appareil.</p>
    <p>Les prestataires techniques peuvent appliquer leurs propres durées de conservation nécessaires au fonctionnement, à la sécurité et à la prévention des abus, conformément à leurs conditions et paramètres applicables au service.</p>

    <h2>Prestataires et destinataires</h2>
    <p>Selon la configuration de production, Nevi utilise notamment Apple (App Store et achats), RevenueCat (gestion technique des abonnements), Render (hébergement backend et base de données) et un fournisseur d’IA/traitement vocal configuré côté serveur tel qu’OpenAI. Les données sont transmises uniquement lorsque cela est nécessaire à leur rôle technique.</p>

    <h2>Transferts internationaux</h2>
    <p>Certains prestataires peuvent traiter des données en dehors de l’Espace économique européen. Dans ce cas, ces transferts doivent reposer sur un mécanisme reconnu par la réglementation applicable, notamment une décision d’adéquation ou des clauses contractuelles types lorsque cela est requis.</p>

    <h2>Sécurité</h2>
    <p>Les communications avec le backend utilisent HTTPS/WSS. Les clés privées des fournisseurs IA restent côté serveur. Les requêtes de traduction nécessitent une session anonyme signée par le backend et font l’objet de limitations de fréquence et de volume.</p>

    <h2>Vos droits</h2>
    <p>Selon votre situation et la réglementation applicable, vous pouvez demander l’accès, la rectification, l’effacement, la limitation ou l’opposition au traitement de données vous concernant, ainsi que la portabilité lorsque ce droit s’applique. Comme Nevi fonctionne sans compte, certaines demandes peuvent nécessiter l’identifiant technique d’installation afin de retrouver les données correspondantes.</p>
    <p>Vous pouvez également retirer les autorisations Microphone ou Notifications dans les réglages iOS, gérer ou annuler votre abonnement via Apple et restaurer vos achats depuis Nevi AI.</p>
    <p>Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir l’autorité de contrôle compétente. En France, vous pouvez notamment contacter la CNIL via <a href="${CNIL_COMPLAINT}">son service de plainte</a>.</p>

    <h2>Contact et demandes relatives aux données</h2>
    <p>${supportContact()}</p>
    `
  );
}
