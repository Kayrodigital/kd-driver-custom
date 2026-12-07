# Réservation Kdrive — diagnostic et activation

## Constat du 7 décembre 2026

| Contrôle | Observation |
|---|---|
| Places navigateur | POST Places Autocomplete HTTP 403, relevé dans le navigateur en production. La clé de la copie locale donne également HTTP 403 `PERMISSION_DENIED` sur l’API REST avec le référent du site. |
| Itinéraire serveur | Part-Dieu → Saint-Exupéry donne HTTP 503 en local et en production. Les [journaux Vercel](https://vercel.com/kayro-digital/kd-driver-custom/logs) consignent `Google Routes indisponible (403)`, dernière occurrence relevée le 7 décembre à 10 h 42, heure de Paris. L’appel direct avec la configuration locale donne HTTP 403 `PERMISSION_DENIED`. |
| Cause confirmée | Google refuse les appels. L’ancienne route traduit le refus de Routes en 503 générique et l’étape 1 s’arrête. La soumission recalcule elle aussi l’itinéraire et aurait échoué sur le même refus. |
| Réglage Google précis | Les réponses consultées ne donnent pas de code permettant de distinguer restriction de clé, service désactivé et facturation. La configuration Google Cloud doit être vérifiée par le détenteur du compte. Les clés locales peuvent différer de celles déployées. |

Le widget d’accueil utilise `hero-search-form.tsx` et transmet le trajet à `/reserver`. Les étapes sont dans `src/components/booking/kd/wizard`, la saisie dans `address-autocomplete.tsx` et le chargement Maps dans `google-maps-loader.ts`. Les routes concernées sont `/api/booking/options` (itinéraire), `/api/reservations` (soumission) et `/api/maps/reverse-geocode` (géolocalisation). Le calcul est dans `google-routes-provider.ts` et le prix interne dans `src/domain/pricing`. L’itinéraire utilise [Routes API computeRoutes](https://developers.google.com/maps/documentation/routes/reference/rest/v2/TopLevel/computeRoutes), pas Distance Matrix. Le serveur a déjà les en-têtes `X-Goog-Api-Key` et `X-Goog-FieldMask` requis.

## Google Cloud

1. Ouvrir la [bibliothèque API](https://console.cloud.google.com/apis/library) sur le projet associé aux clés. Activer **Maps JavaScript API**, **Places API (New)** et **Routes API**. Activer aussi **Geocoding API** si la géolocalisation de l’adresse de départ est utilisée.
2. Dans [Identifiants](https://console.cloud.google.com/apis/credentials), ouvrir la clé navigateur. Choisir la restriction d’application **Sites Web**, ajouter `https://www.kdrive-vtc-lyon.fr/*` et `https://kdrive-vtc-lyon.fr/*`. Pour le développement, préférer une clé distincte autorisée sur `http://localhost:3128/*` et `http://127.0.0.1:3128/*`. Pour la Preview, autoriser son domaine exact ou utiliser une clé dédiée. Restreindre la clé navigateur à Maps JavaScript API et Places API (New).
3. Créer ou corriger une clé **serveur distincte**, sans restriction **Sites Web/référent**. Restreindre ses API à Routes API et, si nécessaire, Geocoding API. Une restriction IP n’est appropriée que si l’IP sortante Vercel est fixe et vérifiée.
4. Vérifier la [facturation](https://console.cloud.google.com/billing) du projet, puis les quotas et erreurs dans [API et services](https://console.cloud.google.com/apis/dashboard). Après changement des clés, redéployer l’environnement concerné et vérifier le trajet test. [Guide Google Routes](https://developers.google.com/maps/documentation/routes/get-api-key) · [Guide Places (New)](https://developers.google.com/maps/documentation/places/web-service/get-api-key).

## Vercel, Supabase et GitHub

Dans les [variables Vercel](https://vercel.com/kayro-digital/kd-driver-custom/settings/environment-variables), vérifier les noms ci-dessous. Séparer Preview et Production. Une Preview qui écrit des données doit utiliser un projet Supabase de test et des destinataires de test.

| Noms | Utilité |
|---|---|
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Maps JavaScript et Places. Publique par conception, restreinte par domaine, intégrée au build. |
| `GOOGLE_MAPS_SERVER_API_KEY` | Routes et géocodage inverse serveur. |
| `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SECRET_KEY` | Base et accès serveur. Appliquer la migration `20261207095833_booking_manual_requests.sql` dans Preview/test d’abord, puis dans Production avant le code. Elle autorise l’absence d’itinéraire et ajoute les tables serveur des rappels et incidents. Les rappels sont consultables dans `booking_callbacks` et transmis à l’adresse propriétaire. |
| `BREVO_API_KEY`, `BREVO_FROM_EMAIL`, `BREVO_FROM_NAME`, `BREVO_OWNER_EMAIL` | Service existant de notification. Le dernier reçoit les rappels. |
| `HEALTHCHECK_SECRET`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `ALERT_EMAIL` | Route de santé et destinataires des alertes, côté serveur uniquement. Prévoir des valeurs de test en Preview. |
| `BOOKING_LOGS_URL` | Facultatif, lien de journaux dans l’alerte. |
| `NEXT_PUBLIC_KD_BOOKING_WHATSAPP` | TODO_CLIENT, numéro WhatsApp validé, format international. Le bouton apparaît une fois renseigné et le site reconstruit. |
| `BOOKING_FORCE_FAIL` | Option de test `1`, active seulement quand `VERCEL_ENV=preview` et que la clé Routes est définie. |

Conserver `NEXT_PUBLIC_KD_DRIVER_PHONE` et les variables existantes d’envoi WhatsApp et SMS. Elles ne servent pas à l’alerte Telegram. Dans les [secrets GitHub Actions](https://github.com/Kayrodigital/kd-driver-custom/settings/secrets/actions), ajouter `HEALTHCHECK_SECRET`, `TELEGRAM_BOT_TOKEN` et `TELEGRAM_CHAT_ID`. Le workflow s’active après fusion sur la branche par défaut, toutes les 30 minutes et à la demande. Le test s’arrête avant l’envoi. Le workflow fournit une capture du formulaire de test lorsqu’elle a pu être prise. Aucun second cron Vercel n’est ajouté, le workflow effectue déjà les deux contrôles.

## Telegram et test de l’alerte

1. Dans Telegram, ouvrir [BotFather](https://t.me/BotFather), lancer `/newbot` et garder le jeton dans un gestionnaire de secrets.
2. Ouvrir la conversation avec le bot, lancer `/start` et envoyer un message de test. Pour un groupe, y ajouter le bot puis lui adresser une commande. Récupérer `message.chat.id` avec [getUpdates](https://core.telegram.org/bots/api#getupdates) depuis un terminal privé, avec le jeton chargé par variable. Ne jamais coller le jeton dans un navigateur, un rapport ou une commande publique.
3. Configurer les variables de test et appliquer la migration dans la base de test. Activer `BOOKING_FORCE_FAIL=1` en Preview et redéployer. Appeler `GET /api/health/booking` avec `Authorization: Bearer …` en utilisant la valeur du coffre. Un 503 doit signaler Routes et déclencher l’alerte. Répéter ne doit pas produire de deuxième alerte serveur de même type pendant 30 minutes. Le bilan GitHub est une alerte de contrôle distincte, avec capture.
4. Tester le formulaire sur cette Preview isolée. Avec les deux adresses saisies à la main, atteindre le choix du véhicule, envoyer uniquement vers la base de test et vérifier `pricing_status=quote_required`, `pricing_snapshot.priceStatus=A_CONFIRMER` et les adresses. Soumettre aussi un rappel et vérifier le destinataire de test.
5. Retirer le forçage, redéployer puis relancer le contrôle. Quand Routes et Places répondent toutes deux, une récupération est signalée si un incident Maps était ouvert. Vérifier la clé navigateur avec la saisie et le consentement Google Maps dans Preview. Le test REST Places de santé ne remplace pas ce contrôle navigateur.

**TODO_CLIENT** — valider le numéro WhatsApp et le texte du mode dégradé. Le libellé provisoire indique que l’équipe vérifie le trajet et convient du prix, sans promettre de délai.
