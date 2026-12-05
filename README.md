> **Lancer Claude Code depuis le dossier de travail `D:\55_GreenBoard_InfiniteCanvas_Project`** (le parent de ce
> dépôt) : de là il voit ensemble l'application, le site et le dossier des licences.

# GreenBoard — site vitrine

Site de présentation et de téléchargement de **GreenBoard**, tableau blanc infini pour l'enseignement (Windows),
en français. Hébergé sur Render : **<https://greenboard-app.onrender.com>**. Plan :
`../GreenBoard/designDocs/04_Sprint4/SPRINT-04.md`.

## 1. Organisation

```
D:\55_GreenBoard_InfiniteCanvas_Project\   ← lancer Claude Code ici
├── GreenBoard\              dépôt public : l'application WPF, le serveur MCP, l'installateur
├── greenboard-website\      ce dépôt (PUBLIC) : le site + les téléchargements (releases)
└── GreenBoard-licensing\    PAS un dépôt : serials-500.csv — ne jamais rien en copier ici
```

- **Astro**, 100 % statique, construit dans `dist/`. Le service statique Render reconstruit et déploie à chaque push
  sur `main` (`npm ci && npm test && npm run build`).
- **Téléchargements** = releases GitHub de **ce** dépôt. Les fichiers n'ont **pas** de numéro de version pour que les
  liens `releases/latest/download/…` visent toujours la dernière.
- **Tableau de démonstration** (héros) : `src/components/Board.astro` ; logique pure (épaisseur selon la pression,
  lissage, fonds quadrillé / Seyès) dans `src/lib/chalk.ts`, testée par `npm test`. Gomme par trait, comme l'application.
- **Sécurité :** CSP à empreintes écrite par Astro dans chaque page, plus des en-têtes HTTP sur le service Render. Pas
  de cookie, pas de traceur, pas de police ni de script tiers. Aucun attribut `style` en ligne (bloqué par la CSP).

## 2. Pages

| Chemin | Contenu |
|---|---|
| `/` | Tableau interactif, fonctions, assistant IA, trois étapes, confidentialité, FAQ |
| `/telecharger/` | Installateur, SmartScreen, quatre étapes (numéro de série ou essai), SHA-256 |
| `/contact/` | Sujets avec messages WhatsApp / e-mail préremplis (numéro de série, installation, IA, remarques) |
| `/mentions-legales/` | Éditeur, licence d'utilisation, confidentialité |

## 3. Commandes

```bash
npm ci
npm run dev      # http://localhost:4321
npm test         # logique du tableau et configuration (node --test)
npm run build    # → dist/
npm run brand    # logo de l'application → favicon, icônes, og.jpg (local seulement, résultats commités)
```

## 4. Où changer quoi

Presque tout est dans **`src/config.ts`** : `site`, `release` (version, taille, SHA-256), `company`, `contact`
(e-mail vide = masqué), `messages` (textes WhatsApp). Couleurs et typographie : `src/styles/global.css`.

## 5. Publier une nouvelle version du logiciel

1. Dans `../GreenBoard` : `<Version>` du csproj, puis `pwsh -File installer\build-installer.ps1`
   (nouveaux numéros d'abord si besoin : voir §7).
2. Ici : mettre à jour `release` dans `src/config.ts` (version, taille, SHA-256 affiché par le script).
3. Créer la release GitHub avec le fichier **renommé sans numéro de version** :
   ```powershell
   Copy-Item ..\GreenBoard\dist\GreenBoard-Setup-X.Y.Z.exe $env:TEMP\GreenBoard-Setup.exe
   # SHA256SUMS.txt : "<sha256>  GreenBoard-Setup.exe"
   gh release create vX.Y.Z $env:TEMP\GreenBoard-Setup.exe $env:TEMP\SHA256SUMS.txt --title "GreenBoard X.Y.Z" --latest
   ```
4. `git commit` + `git push` → Render redéploie en une à deux minutes.

## 6. Render

- CLI : `%LOCALAPPDATA%\Programs\render-cli\render.exe` (`render login` une fois). Service **`srv-dca0kfm8bjmc738i62vg`** (`greenboard-app`, d'où l'URL `greenboard-app.onrender.com` : le sous-domaine `greenboard` était pris et Render le fixe à la création), créé avec
  `render services create --type static_site …` ; voir `render services` et `render deploys list <id du service>`.
- Les **en-têtes HTTP** sont posés sur le service ; `render.yaml` les documente mais le modifier ne change **pas** le
  service en ligne.

## 7. Numéros de série (jamais dans ce dépôt)

- L'application accepte un numéro dont le SHA-256 figure dans
  `GreenBoard/src/InfiniteCanvas.App/Licensing/serials.sha256` (500 depuis la 1.2.0).
- Les numéros en clair : `..\GreenBoard-licensing\serials-500.csv` (remplir la colonne `Recipient`).
- Nouveau lot : `pwsh -File tools\generate-serials.ps1 -Count N -Note "..."` dans `../GreenBoard`, puis une nouvelle
  version.

## 8. Règles de ce dépôt public

- Jamais de numéros de série, de données de vente, de clés privées ni de fichiers `.env`.
- Pas de données personnelles au-delà des coordonnées professionnelles déjà affichées.
- Captures d'écran : uniquement des tableaux fictifs.
