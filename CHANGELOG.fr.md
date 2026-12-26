# Changelog

Toutes les modifications notables de `kliz` sont documentées dans ce fichier.
Le projet suit le versionnage sémantique.

## [Unreleased]

### Modifié

- IndexNow permet de réessayer après une réponse HTTP 408, comme les fournisseurs Google.
- Les métadonnées de packaging requièrent désormais `setuptools>=77` pour PEP 639, déclarent `LICENSE` comme fichier de licence et indiquent la prise en charge du typage. La dépendance de build redondante `wheel` est supprimée.

### Corrigé

- Les fichiers `--batch` et l'entrée standard sont lus en UTF-8 en supprimant
  l'indicateur d'ordre des octets (BOM) : un fichier enregistré par un éditeur
  Windows ne produit plus `\ufeffhttps://…` comme première URL, et la lecture ne
  dépend plus de l'encodage de la locale. Une entrée qui n'est pas de l'UTF-8
  valide est désormais une erreur de configuration (code de sortie 2) au lieu
  d'une « erreur inattendue » (#25).

- `max-attempts = 0` dans le fichier de réglages est désormais refusé comme
  erreur de configuration (code de sortie 2), comme `--max-attempts 0`. Il était
  jusqu'ici remplacé silencieusement par une seule tentative (#21).

- `--since` (et le réglage `since`) accepte désormais une date-heure UTC
  terminée par `Z` ou `z`, comme `2026-10-01T00:00:00Z`, sous Python 3.10. Elle
  y était refusée comme erreur de configuration, alors que le même format dans
  un `<lastmod>` de sitemap était lu correctement. Un `z` minuscule est
  désormais accepté sur toutes les versions de Python (#20).

- Un `--timeout` (ou `KLIZ_TIMEOUT`) nul, négatif ou non fini est désormais une
  erreur de configuration (code de sortie 2) sur toutes les commandes, au lieu
  d'une « erreur inattendue » (code de sortie 1) lors de la lecture d'un sitemap.
  `--timeout inf`, accepté jusqu'ici, est désormais refusé lui aussi.

- Afficher l'aide et la version avant de charger la configuration, même si
  le fichier est mal formé ou introuvable (#23).

- Ignorer les valeurs `Retry-After` non ASCII mal formées sans perdre le statut
  HTTP du provider ni la possibilité de réessayer.

- Encapsule les erreurs d'authentification Google pendant les requêtes API dans
  une `ProviderError`, y compris les erreurs de renouvellement. Elle est non
  réessayable, sauf si le point de terminaison des jetons de Google était
  seulement indisponible temporairement (#15).

### Ajouté

- Fichiers communautaires : `CODE_OF_CONDUCT.md` (Contributor Covenant 2.1),
  `SUPPORT.md`, `GOVERNANCE.md` et un formulaire d'issue **Question**.
- Section **Communauté** dans le README : façons de contribuer, première pull
  request, feuille de route, aide, gouvernance et contributeurs.

### Modifié

- Nouveau site de documentation dans `docs/`, en anglais et à l'identité « Signal » :
  exécution animée de `kliz notify`, vérificateur d'URL dans le navigateur qui
  reproduit `kliz.normalize_url()` et affiche la requête IndexNow, mise en place via
  la CLI, la GitHub Action et Python, référence des commandes, options, entrées de
  l'Action et codes de sortie, FAQ et générateur de configuration. Il remplace la
  page française v0.2.0.

## [0.3.1] - 2026-10-08

### Ajouté

- Identité visuelle « Signal » dans `docs/brand/` : symbole, logos horizontaux et
  empilés (sombres et clairs), avatar GitHub, aperçu social et règles d'usage.
  L'en-tête du README change de logo selon le thème clair ou sombre de GitHub, et
  le site de documentation reçoit les nouvelles favicons et l'icône Apple.

### Modifié

- README repensé : en-tête centré avec logo et badges, tableau de couverture des
  moteurs, installation via `pipx` (corrige `externally-managed-environment` sur
  les distributions Linux récentes), entrées de l'Action et options CLI en
  tableaux, recettes repliables.

## [0.3.0] - 2026-10-08

### Changements incompatibles

- Les bibliothèques Google passent dans l'extra `google` : installez
  `kliz[google]` pour utiliser `GoogleProvider` ou `GoogleSearchConsoleProvider`.
  Sans lui, ils lèvent `MissingDependencyError` (une `ImportError`) et la CLI
  termine avec le code `2`. Un simple `pip install kliz` passe d'environ 144 Mo
  et 24 paquets à environ 4 Mo et 7.
- Python 3.10 ou plus récent est requis (Python 3.9 est en fin de vie depuis
  octobre 2025).

### Ajouté

- `NotificationResult.urls` : les URL couvertes par chaque résultat.
- `BatchProvider.validate_url()` : point d’extension de validation par URL
  utilisé par l’orchestrateur.
- `kliz indexnow keygen` (`--write DIR`, `--site URL`) et
  `kliz indexnow verify-key`, appuyés sur `IndexNowProvider.generate_key()`,
  `key_file_url()` et `verify_key()`. La vérification détecte les fichiers
  absents, les redirections, les mauvaises clés et les pages HTML servies en
  `200` pour les chemins inconnus.
- Lecture de sitemaps : `read_sitemap()` et `kliz notify --sitemap` (URL ou
  fichier, gzip, index de sitemaps, filtre `--since` sur `<lastmod>`), analyse
  via `defusedxml`, plafond de 50 Mo et erreurs claires quand une page HTML est
  servie à la place du sitemap. Nouvelle dépendance : `defusedxml`.
- `GoogleSearchConsoleProvider` : soumet à nouveau un sitemap via l'API Search
  Console, la méthode prise en charge pour signaler des changements à Google
  pour toute page. Options CLI `--gsc-site`, `--gsc-sitemap`,
  `--gsc-service-account-file` (`KLIZ_GSC_*`).
- GitHub Action (`action.yml`) : notifie après chaque déploiement depuis un
  sitemap ou une liste d'URL, vérifie d'abord la clé IndexNow ; testée en CI
  par une exécution à blanc.
- Retry plus intelligent : `Kliz` respecte `Retry-After` (secondes ou date
  HTTP), plafonne les attentes avec `max_delay` (60 s par défaut), accepte un
  budget total `deadline` et un `rng` injectable. `ProviderError` et
  `NotificationResult` gagnent `retry_after` ; les résultats indiquent aussi
  `attempts`. Option CLI `--max-attempts` (`KLIZ_MAX_ATTEMPTS`) et entrée
  d'action `max-attempts` (3 par défaut).
- `kliz.normalize_url()` ; les providers soumettent des URL normalisées
  (schéma et hôte en minuscules, punycode pour les domaines internationaux,
  sans port par défaut, `/` pour un chemin vide, encodage des caractères non
  sûrs) et `notify_many` dédoublonne sur cette forme.
- `allow_query` sur `IndexNowProvider`, `BatchProvider` et `GoogleProvider`
  pour accepter des URL canoniques avec chaîne de requête ; option CLI
  `--allow-query` (`KLIZ_ALLOW_QUERY`) et entrée d'action `allow-query`.
- Journalisation sur la hiérarchie de loggers `kliz` (silencieuse par défaut
  grâce à un `NullHandler`), hooks `on_result` / `on_retry` sur `Kliz` avec le
  nouveau `RetryEvent`, et options CLI `-v` / `-vv`. La GitHub Action journalise
  en `INFO`. Les clés d'API sont masquées en `<key>` dans les messages de
  fichier clé et ne sont jamais journalisées.
- Fichier de configuration de la CLI : `kliz.toml` ou `[tool.kliz]` dans
  `pyproject.toml` (ou `--config CHEMIN`), après les options et les variables
  `KLIZ_*` en priorité ; un réglage `sitemap` permet `kliz notify` sans
  argument. Nouvelle dépendance `tomli` sous Python 3.10 uniquement.
- Rapport `kliz notify --json`, URL depuis l'entrée standard (`kliz notify -`,
  `--batch -`) et `--timeout` (`KLIZ_TIMEOUT`).
- `kliz notify --dry-run` liste les URL sans rien envoyer.

### Modifié

- Métadonnées du paquet et aide de la CLI en anglais ; statut Beta.
- `GoogleProvider` et `GoogleSearchConsoleProvider` partagent une base commune.

- Le jitter du retry est proportionnel (jusqu'à 25 % du délai) au lieu d'un
  fixe de 0 à 0,25 s.

- Des réglages de provider invalides dans la CLI (comme une clé IndexNow mal
  formée) terminent avec le code `2` et un message clair au lieu d'une
  « erreur inattendue ».

### Corrigé

- Le jitter du retry venait d'un générateur réensemencé avec l'horloge à chaque
  attente ; il utilise désormais un vrai générateur aléatoire.

- `Kliz.notify_many` regroupe les URL par hôte avant le découpage : mélanger
  `a.com` et `www.a.com` ne fait plus échouer tout le lot.
- Une URL invalide (chaîne de requête, schéma incorrect, hors du chemin de
  `key_location` IndexNow) est signalée comme un échec individuel au lieu de
  faire rejeter tout le lot.
- IndexNow ne vérifiait que la première URL d’un lot par rapport à
  `key_location` ; toutes les URL sont désormais vérifiées.
- `notify_many` supprime les espaces et les doublons.
- `kliz notify --batch` envoie de vrais lots (une requête par hôte et par
  tranche au lieu d’une par URL) et ignore les commentaires `#` indentés.

## [0.2.0] - 2026-09-29

### Ajouté

- Retry opt-in sur `Kliz` (`max_attempts`) avec backoff exponentiel et jitter ;
  `sleep` et `clock` injectables ; désactivé par défaut.
- Orchestration par lots : `Kliz.notify_many` / `notify_many_detailed`, avec
  découpage selon `max_urls_per_request` et repli en boucle `notify`.
- Base `BatchProvider` et helpers HTTP partagés (`_http.py`) pour faciliter
  l'ajout de nouveaux moteurs à lots.
- Session HTTP `requests` réutilisable dans `IndexNowProvider`, avec injection
  d'une session externe et méthode `close()`.
- Construction paresseuse du client Google Indexing.
- Point d'entrée CLI `kliz` (`notify`, `providers`) avec configuration via
  arguments ou variables d'environnement `KLIZ_*`.
- Hook `BaseProvider.close()` et gestionnaire de contexte sur `Kliz`.

### Modifié

- Validation stricte des URL de notification (`require_clean` : rejet de `?` et
  `#`).
- `IndexNowProvider` s'appuie sur `BatchProvider` et les helpers HTTP partagés.

## [0.1.0] - 2026-07-29

### Ajouté

- Architecture Adapter/Strategy avec `BaseProvider`.
- Provider IndexNow avec notification unitaire et par lots.
- Provider Google Indexing pour les pages officiellement éligibles.
- Orchestrateur `Kliz` avec résultats simples et détaillés.
- Erreurs structurées indiquant si une opération peut être retentée.
- Validation des URL, clés IndexNow, timeouts et chemins de clés.
- Tests unitaires mockés, contrôle de couverture, lint et typage strict.
- CI multi-version Python et publication PyPI via Trusted Publishing.

La version de référence, en anglais, est [`CHANGELOG.md`](CHANGELOG.md).
