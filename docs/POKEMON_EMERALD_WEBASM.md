# Pokémon Emerald WebAssembly Integration

This repository is being adapted to use the Pokémon Emerald WebAssembly browser engine as its game runtime.

## Upstream engine

- Repository: https://github.com/tripplyons/pokeemerald-wasm
- Local path (Git submodule): `engine/pokeemerald-wasm`
- Browser frontend: `engine/pokeemerald-wasm/web/`
- Build target: `make wasm`
- Local web server: `make serve-wasm`

The engine is tracked as a Git submodule rather than copied into this repository. This keeps upstream history and ownership intact and avoids overwriting the existing Monster Quest files while the migration is being prepared.

## Initialize the engine

After cloning this repository, initialize its submodule:

```sh
git submodule update --init --recursive
cd engine/pokeemerald-wasm
```

Follow the upstream `INSTALL.md` for the required compiler/toolchain dependencies. Then build and run the browser frontend using the upstream instructions:

```sh
make wasm
make serve-wasm
```

The WASM build and browser runtime have not yet been wired into the root Vite/Phaser application or deployed. The existing Monster Quest app and its database remain untouched on this integration branch.

## Thai language integration

Thai translation source: https://github.com/kijtiaskp/pokeemerald-th

That project provides Thai translation data, Thai font/shaping changes, and a BPS patch workflow for a user-owned, compatible Pokémon Emerald ROM. Its patch output is not automatically interchangeable with the WebAssembly engine's generated assets. The Thai engine changes must be ported and verified against the WASM build before claiming the browser game is fully Thai.

## Legal and distribution notes

- The upstream WebAssembly repository does not declare a license in its GitHub repository metadata. Obtain permission or clarification from its maintainers before redistributing or publishing a derivative bundle.
- Do not commit or host commercial Pokémon ROM files. A user must supply their own legally obtained game copy where required.
- Pokémon names, characters, artwork, music, and related marks belong to their respective rights holders.
