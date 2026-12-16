# Drone Arena 3D

Jeu de combat de drones en 3D : 7 zones de guerre, monstres, boss, compétences, musique dynamique.
Disponible en français et en anglais, au clavier/souris, à la manette et sur écran tactile.

**Développé par l'ingénieur logiciel Ismail MOUYAHADA** · Developed by software engineer Ismail MOUYAHADA
© 2026 Ismail MOUYAHADA — https://github.com/ghostland-dev

## Jouer en ligne

Version web (navigateur, ordinateur et mobile) : https://ghostland-dev.github.io/drone-arena-3d/

## Installer et jouer

Téléchargements : https://github.com/ghostland-dev/drone-arena-3d/releases/latest

| Système | Fichier | Comment le lancer |
|---|---|---|
| Windows 10/11 (64 bits) | `Drone-Arena-3D-Setup-1.0.0-Windows-x64.exe` | Lancer l'installateur. Windows SmartScreen peut afficher « Windows a protégé votre ordinateur » : cliquer sur *Informations complémentaires* puis *Exécuter quand même*. |
| Windows portable | `Drone-Arena-3D-1.0.0-Windows-x64.zip` | Décompresser, puis lancer `Drone Arena 3D.exe`. |
| macOS Apple Silicon (M1–M4) | `Drone-Arena-3D-1.0.0-mac-arm64.dmg` (ou `.zip`) | Ouvrir le `.dmg`, glisser l'app dans Applications. L'app n'est pas signée par Apple : si macOS la bloque, ouvrir le Terminal et taper `xattr -cr "/Applications/Drone Arena 3D.app"`, ou passer par *Réglages Système > Confidentialité et sécurité > Ouvrir quand même*. |
| macOS Intel | `Drone-Arena-3D-1.0.0-mac-x64.dmg` (ou `.zip`) | Même chose que ci-dessus. |
| Linux (toutes distributions) | `Drone-Arena-3D-1.0.0-linux-x86_64.AppImage` | `chmod +x Drone-Arena-3D-*.AppImage` puis double-clic. |
| Debian / Ubuntu | `Drone-Arena-3D-1.0.0-linux-amd64.deb` | `sudo apt install ./Drone-Arena-3D-1.0.0-linux-amd64.deb` |

Touche **F11** : plein écran. Le jeu fonctionne entièrement hors ligne.

## Compiler soi-même

```bash
npm install
npm start            # lancer en développement
npm run dist:linux   # AppImage + .deb
npm run dist:win     # Windows
npm run dist:mac     # macOS (sur un Mac)
```

Le jeu lui-même est dans `src/index.html`. `npm run prepare-game` le copie dans `game/` et remplace les liens CDN par des fichiers locaux.

## Compilation automatique (GitHub Actions)

Créer un tag pour lancer la compilation des versions bureau :

```bash
git tag v1.0.0 && git push origin v1.0.0
```

Le workflow `.github/workflows/release.yml` compile sur de vraies machines Windows, macOS et Linux
et publie un installateur Windows (`Setup.exe`), des `.dmg` macOS, l'AppImage et le `.deb` dans une Release GitHub.
Pour supprimer les avertissements de sécurité, ajouter un certificat de signature (Windows) et un compte
Apple Developer (macOS) dans les secrets du dépôt — voir les commentaires du workflow.

## Version web (GitHub Pages)

Le workflow `.github/workflows/pages.yml` publie `src/index.html` sur GitHub Pages à chaque push sur `main`.
Activer une fois : *Settings > Pages > Source : GitHub Actions*.
