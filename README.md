# Drone Arena 3D

A 3D drone combat game with seven war zones, monsters, bosses, skills and dynamic music. It is available in English and French, and works with a keyboard and mouse, a gamepad or a touch screen.

**[Play in the browser](https://ghostland-dev.github.io/drone-arena-3d/)**

![Drone Arena 3D](docs/screenshot.png)

## Download

The desktop versions work offline. Get them from the [latest release](https://github.com/ghostland-dev/drone-arena-3d/releases/latest).

| System | File | How to start |
|--------|------|--------------|
| Windows 10 and 11 | `Drone-Arena-3D-Setup-1.0.0-Windows-x64.exe` | Run the installer. If SmartScreen shows a warning, choose *More info*, then *Run anyway*. |
| Windows, portable | `Drone-Arena-3D-1.0.0-Windows-x64.zip` | Unzip it and start `Drone Arena 3D.exe`. |
| macOS, Apple Silicon | `Drone-Arena-3D-1.0.0-mac-arm64.dmg` | Drag the app to Applications. |
| macOS, Intel | `Drone-Arena-3D-1.0.0-mac-x64.dmg` | Drag the app to Applications. |
| Linux, any distribution | `Drone-Arena-3D-1.0.0-linux-x86_64.AppImage` | Run `chmod +x` on the file, then open it. |
| Debian and Ubuntu | `Drone-Arena-3D-1.0.0-linux-amd64.deb` | `sudo apt install ./Drone-Arena-3D-1.0.0-linux-amd64.deb` |

The builds are not signed. If macOS blocks the app, open *System Settings > Privacy & Security* and choose *Open Anyway*.

Press **F11** for full screen.

## Build it yourself

```bash
git clone https://github.com/ghostland-dev/drone-arena-3d.git
cd drone-arena-3d
npm install
npm start            # run in development
npm run dist:linux   # AppImage and .deb
npm run dist:win     # Windows
npm run dist:mac     # macOS, on a Mac
```

The game is in `src/index.html`. `npm run prepare-game` copies it to `game/` and replaces the CDN links with local files.

## Releases

A version tag starts the `release.yml` workflow. It builds on Windows, macOS and Linux runners, then attaches the files to a GitHub release:

```bash
git tag v1.0.0 && git push origin v1.0.0
```

The `pages.yml` workflow publishes the browser version at each push to `main`.

## Author

**Ismail Mouyahada**, software and DevOps engineer

- [GitHub](https://github.com/ghostland-dev)
- [LinkedIn](https://www.linkedin.com/in/ismail-mouyahada/)
- [Website](https://www.ismail-mouyahada.com)
