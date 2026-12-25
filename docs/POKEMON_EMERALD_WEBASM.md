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

### Thai port implementation checklist

The translation repository's README identifies the following concrete components. These are the port targets; they have not yet been copied into the WASM engine:

1. **Font assets and metrics:** generate Thai glyph sheets for all five game font variants, plus glyph-width data and character-map entries. Preserve the WASM engine's existing asset-generation conventions rather than overwriting generated assets blindly.
2. **Thai shaping in the build preprocessor:** port the preprocessing rules for tone-mark placement above upper vowels, left-shifting glyphs such as ป/ฝ/ฟ/ฬ where needed, and splitting ำ into its component marks where the font layout requires it.
3. **Runtime text renderer:** adapt the Thai project's `src/text.c` changes so zero-width vowels and tone marks are drawn over the preceding base glyph with transparent backgrounds. Check clipping, line wrapping, and all font variants.
4. **Long text handling:** port the single-line marquee behavior from `src/text_marquee.c` and the battle HP-name display changes, then test dialogue, menus, battle messages, Pokédex, item descriptions, and save-name screens.
5. **Translation pipeline:** bring over the extraction, validation, insertion, and string data tooling from `tools/src/`. Retain token/control-code validation, byte-length limits, and the project's line-breaking behavior; do not blindly replace the WASM fork's build scripts.
6. **Save/data compatibility:** review the Thai project changes to Pokémon-name and related field lengths before porting. Verify save layout compatibility and preserve existing WASM save import/export behavior.
7. **QA:** run the Thai project's emulator-driven test cases where practical, then add browser WASM screenshots and manual checks for the title screen, dialogue, party, summary, bag, Pokédex, and battles.

The Thai source README reports about 16,300 translated strings, but also documents untranslated image-based UI, a Latin-only nickname keyboard, and other known limitations. These should remain visible in release notes rather than being described as a fully translated game.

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


## Mobile fullscreen controls

The feature branch now includes a frontend overlay in `patches/pokemon-emerald-mobile.css` and `patches/pokemon-emerald-mobile.js`. The build workflow copies these files into the checked-out WASM submodule and injects them into its browser page without modifying the upstream submodule commit.

- Fullscreen mode gives the game canvas the available viewport and removes the masthead, status, keyboard hint, speed panel, and save controls from the play area.
- Touch controls remain as compact translucent D-pad and A/B buttons near the lower screen edges; Start and Select are hidden from the main touch layout.
- A small Thai-language toggle hides or restores the touch controls.
- The page opts into safe-area insets and requests landscape orientation after fullscreen when the browser permits it. Devices that reject orientation locking still remain usable.
- The standard fullscreen button remains the entry/exit control. Fullscreen behavior and touch placement still require real-device verification after a successful WASM build.

This is a presentation patch only. It does not change game logic, include a Pokémon ROM, or mark the engine as deployed.


## Thai in-game cheat menu

The feature branch adds a browser-side cheat panel through `patches/pokemon-emerald-cheats.js` and `patches/pokemon-emerald-cheats.css`. The build workflow copies and injects these assets into the upstream browser frontend without editing the submodule.

Available actions:
- Set player money to 9,999.
- Add or refill a stack of 99 Poké Balls.
- Maximize quantities for items already present in the bag.
- Set game speed to 1×, 2×, or 4× using the existing speed controls.

The menu checks that the WASM save-block pointers and memory ranges are valid before writing. Cheat changes are made to live save-block memory; the player should use the game's own save function afterward. This is a browser overlay, not a server-side or anti-cheat bypass. It has not yet been runtime-tested against a successful WASM build, so do not treat the cheats as verified until the workflow passes and a real browser session confirms the save behavior.

Starter artwork has not been altered in this change. Treecko, Torchic, and Mudkip remain the original Emerald designs; changing their sprite palettes or pixels requires editing the actual source sprite/palette assets and verifying the result in-game, rather than applying a blanket canvas filter that would recolor the entire game.


## Hoenn starter appearance adjustment

The build applies a restrained color lift to the normal palettes for Treecko, Torchic, and Mudkip using `patches/pokemon-emerald-starter-palette-tune.py`. It slightly increases saturation and brightness only in each starter's characteristic color entries. Sprite pixel shapes, animations, evolution lines, stats, and battle behavior remain unchanged. The upstream submodule is left pinned; the adjustment is applied only to the checked-out build workspace.
