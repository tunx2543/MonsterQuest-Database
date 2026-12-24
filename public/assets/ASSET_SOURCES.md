# Monster Quest — asset source register

Research updated: 2026-12-24

## Production rules
- Target style: original 16x16 top-down pixel-art RPG, crisp pixels, coherent palette per region.
- Use actual creator-supplied PNG files and editable Tiled maps. No code-generated drawing, AI-generated images, ripped Pokémon art, or unlicensed commercial assets.
- Preserve original readme/license. Do not redistribute raw asset packs as a standalone download.
- **No asset ZIP/PNG has been downloaded into this repository or imported into Phaser yet.** A source listing is not proof that files are integrated.

## Approved free overworld candidate — Puny World 16x16 by Shade

Original creator page: https://merchant-shade.itch.io/16x16-puny-world

- Listing identifies the pack as free and CC0 1.0 Universal. Commercial use and modification are allowed; attribution is optional.
- Creator listing says no generative AI was used.
- Includes 16x16 grass/terrain, trees, elevation, dirt paths, animated river/sea, buildings, resource nodes, and sample Tiled JSON/TMJ maps.
- The listing exposes two free downloads: `PUNY_WORLD_v1.zip` (109 kB) and `punyworld-overworld-tileset.png` (98 kB).
- Planned use: first playable overworld prototype (Verdant Village + Meadow Route), subject to inspection of the downloaded archive and map compatibility.

License reference: https://creativecommons.org/publicdomain/zero/1.0/

## Other free candidates — not yet approved for integration

1. Mini Meadow — 16x16 Pixel-Art Tileset (CC0): https://myobln.itch.io/game-assets
   - Listing states 75 tiles, ground variants, 4-frame water, shore transitions, props, sample scene, manifest and CC0-1.0.
   - Candidate for nature details only after checking the actual PNGs and ensuring the visual style matches Puny World.
2. Wheatfields Tileset: https://getassetpack.com/asset/oga-wheatfields-tileset
   - Listed as free, CC0, 16x16, top-down; includes field, trees, ocean, houses and paths.
   - Creator warns that some tiles may be rough or repetitive. Do not use without visual QA.
3. Wafu Town 16x16: https://keimori-lab.itch.io/wafu-town-16x16-tileset
   - Listing says CC0 and includes a small Japanese-town tileset and Tiled TSX.
   - The creator discloses AI-assisted/code-generated graphics; **excluded** under the project's no-code-drawn-art requirement.

## Explicitly rejected — do not ask the user to pay

- Mossvale 16x16 Tileset: https://kestrelwick.itch.io/mossvale-16x16-tileset
  - Despite a CC0 license, the current listing requires a minimum purchase of **US$5.99**. Not suitable for this free-only project.
- reodesuxz Forest and Village / Desert Town / Winter Forest packs:
  - The listings say "Name your own price", but this may lead to a purchase/payment screen depending on the user's flow. Do not rely on them or ask the user to pay. Use only if a clearly visible $0/no-payment download is available to the user.
- TheTogi Starter Village and Pixel Dungeon:
  - Excluded because the creator discloses AI-assisted procedural/code art; Pixel Dungeon is also paid.

## Monster and character references (not approved as final roster assets)

- Monster Anim Pack by Cole Foster: https://colefoster.itch.io/monster-anim-pack
  - CC0, 8 monsters, four directions, idle/walk/attack/hurt/death, 64x64 cells, PNG/Aseprite/atlas JSON.
  - Creator says art is rendered by original Python drawing code. Excluded from production because Monster Quest requires actual authored pixel-art assets, not code-drawn art. Technical reference only.
- N3XUS Starter FREE: https://samura133.itch.io/n3xus-starter-free
  - Free commercial use with required credit; 4 heroes, 3 pets, 1 mount and 6 animated monsters with Aseprite JSON.
  - Different 32x32/32x64 style/scale. Do not mix into the 16x16 overworld until visual review; retain license if selected.

## Pending asset gaps
- Player hero sheet: 16x16 or consistent 32x32 family, four directions, idle/walk.
- Original NPC sheets with stable foot anchor.
- Original Monster Quest designs for mq001–mq150. Database sprite paths alone are not image assets.
- Hand-authored cave/ruins tileset.
- Indoor/lab/shop/healing-center tileset if the selected world pack does not include matching interiors.
- UI icons, battle effects, capture animation, music and SFX with verified licenses.

## Import checklist
- Download from the creator's original listing, not scraped sprite sites.
- Keep original archive, README and license.
- Record creator, URL, license, download date, changes and destination path.
- Inspect dimensions, transparency, native tile size, palette, sprite baseline, animation frame order and Tiled metadata.
- Tiled JSON: embed tileset definitions; use CSV or uncompressed Base64 tile data for Phaser compatibility; name layers exactly as the scene loader expects.
- Use explicit tile property `collides: true` for solid tiles. Keep visual canopy/roof layers above the player and decoration layers non-solid.
- Use nearest-neighbour scaling at integer factors only.
