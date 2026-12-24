# Monster Quest — Asset Import and Publishing

## Verified asset bundle

The repository workflow accepts these ZIP files at the repository root:

- `PUNY_WORLD_READY_FOR_GITHUB.zip`
- `PUNY_CHARACTERS_READY_FOR_GITHUB.zip`

On every GitHub Actions build, the workflow extracts them into `public/assets/` before Vite builds the site. The ZIP files are removed from the runner workspace after extraction.

### Puny World bundle layout

The world bundle must extract these paths:

- `public/assets/tilesets/punyworld-overworld-tileset.png`
- `public/assets/maps/punyworld/verdant-village.json`
- `public/assets/maps/punyworld/meadow-route.json`
- `public/assets/maps/punyworld/source/Tiled/`
- `public/assets/maps/punyworld/manifest.json`

The Verdant Village map is 30×30 tiles and Meadow Route is 50×50 tiles. Both use the layer names `Ground`, `Objects`, `Above_Player`, and `Collision`. The tileset includes collision metadata; water animation metadata is retained in the imported map/tileset data.

### Player and character bundle

The game currently expects a player sprite sheet at:

`public/assets/sprites/player.png`

The Phaser loader is configured for 32×32 frames. The matching Puny Characters pack uses 32×32 sprite cells and is CC0. Prepare and inspect the extracted sheets before assigning NPC sprites or animation frame ranges; do not rename an arbitrary sheet to `player.png` without checking its layout.

## Enable GitHub Pages

The Actions workflow's build job can succeed while the deploy job fails if Pages has not been enabled for the repository.

1. Open https://github.com/tunx2543/MonsterQuest-Database/settings/pages
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Save, then open the Actions tab and inspect the latest **Build and deploy Monster Quest** run.

## Current limitations

- The TypeScript/Vite production build has been verified successful.
- Publishing remains blocked until GitHub Pages is enabled.
- The game cannot enter the world scene until the Puny World bundle and the player sprite sheet are present in the repository build.
- The monster PNGs are not yet a complete production set. Database sprite paths are not evidence that artwork exists.
- Do not replace missing artwork with emoji, generated primitives, or code-drawn placeholder sprites.
