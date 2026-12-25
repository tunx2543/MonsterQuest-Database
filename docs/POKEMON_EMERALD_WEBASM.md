# Pokémon Emerald WebAssembly Integration

This branch tracks the upstream Pokémon Emerald WebAssembly engine as a Git submodule and prepares the existing repository for a controlled migration.

## Selected projects

- Web engine: [tripplyons/pokeemerald-wasm](https://github.com/tripplyons/pokeemerald-wasm)
- Thai translation project: [kijtiaskp/pokeemerald-th](https://github.com/kijtiaskp/pokeemerald-th)

The web engine recompiles the Pokémon Emerald decompilation to WebAssembly and includes its own browser frontend in `web/`. Its browser UI already includes a 240×160 game canvas, touch D-pad and A/B/Start/Select buttons, speed controls, fullscreen, and save import/export. The engine is not the existing Phaser Monster Quest game.

## Engine source in this repository

- Git submodule: `engine/pokeemerald-wasm`
- Pinned upstream commit: `fd83f5b6e609b61b0b10777e32c74343e1a81b41`
- Browser entry point: `engine/pokeemerald-wasm/web/index.html`
- Browser runtime: `engine/pokeemerald-wasm/web/app.js`
- Browser styles: `engine/pokeemerald-wasm/web/style.css`
- WASM output: `build/wasm/pokeemerald.wasm` (inside the submodule)
- Upstream build targets: `make wasm` and `make serve-wasm`

Initialize the source after cloning:

```sh
git submodule update --init --recursive
cd engine/pokeemerald-wasm
```

Follow upstream `INSTALL.md` for compiler, assembler, Python, and asset-tool dependencies. Build and serve the engine using the upstream Makefile:

```sh
make wasm
make serve-wasm
```

## Thai translation integration

The Thai project describes roughly 16,300 translated strings, Thai glyph/font generation, Thai vowel/tone-mark positioning, and a BPS patch workflow. It is a separate decompilation/translation pipeline, not a drop-in language pack for the WebAssembly build.

Important compatibility issue: the Thai project's `rom/` submodule is based on its own `thai-engine` source branch. The WebAssembly port is a different source tree with WASM-specific runtime changes. Simply applying the BPS patch to the WASM output, or copying the patcher HTML into this repository, will not make the WASM game Thai. The required work is to port the Thai engine/font/text changes and translation insertion pipeline onto the WASM source, then rebuild and test the browser version.

Translation project usage and build notes are documented at https://github.com/kijtiaskp/pokeemerald-th. It requires a user-owned compatible Emerald ROM for its patcher workflow and does not distribute the ROM.

## Automated build workflow

The feature branch now includes `.github/workflows/pokemon-emerald-wasm-build.yml`. It checks out the repository with recursive submodules, installs the Linux compiler/linker and asset-build dependencies, runs `make wasm`, verifies that the browser server can return its frontend and WASM file, and uploads the generated WASM binary as a short-lived GitHub Actions artifact.

The workflow runs on pushes affecting the engine submodule/workflow on this feature branch, and can also be started manually from the Actions tab. It is a build-verification workflow only: it does not replace the existing Pages deployment, publish a playable site, or bundle a Pokémon ROM. A successful workflow run is required before treating the WASM build as verified.

## Current migration status

1. **Source reference added:** complete. The upstream WASM project is pinned as a Git submodule.
2. **Integration notes added:** complete.
3. **Root application switch:** not yet done. The root Vite/Phaser application and its current GitHub Pages workflow still build Monster Quest. The workflow has deliberately not been changed to deploy an unbuilt WASM engine.
4. **WASM build verification:** pending. No successful build artifact has yet been generated in this repository.
5. **Thai port:** pending. Thai shaping, font glyphs, translated strings, and engine changes still need to be ported and tested against the WASM frontend.
6. **Mobile browser test and deployment:** pending until the WASM build and Thai port are ready.

The existing Monster Quest source, assets, and `database/*.json` are preserved on this feature branch and on `main`.

## Legal and distribution notes

- The upstream WebAssembly repository does not declare a license in its GitHub repository metadata. Clarify redistribution and derivative-work permissions with the maintainers before publishing a bundled build.
- Do not commit or host commercial Pokémon ROM files. A user must supply their own legally obtained compatible game copy where required.
- Pokémon names, characters, artwork, music, and related marks belong to their respective rights holders.
