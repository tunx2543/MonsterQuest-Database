# Monster Quest — asset source register

Research updated: 2026-12-24

## Production rules
- Target style: original 16x16 top-down pixel-art RPG, crisp pixels, coherent palette per region.
- Use actual creator-supplied PNG files and editable Tiled maps. No code-generated drawing, AI-generated images, ripped Pokémon art, or unlicensed commercial assets.
- Preserve original readme/license and provenance.
- **PUNY_WORLD_v1.zip has now been received and inspected locally.** Its PNG, TSX and five TMJ maps are verified. They have been arranged in a prepared import bundle, but have **not yet been committed as binary/image assets to this repository or loaded by Phaser**.

## Received and inspected — Puny World 16x16 by Shade

Original creator page: https://merchant-shade.itch.io/16x16-puny-world

- License: CC0 1.0 Universal; creator listing permits commercial and non-commercial use and modification, and says no generative AI was used.
- Actual uploaded tileset: 432 × 1040 px, RGBA, 16 × 16 native tile grid.
- Actual uploaded Tiled TSX: 27 columns, 1,755 declared tile slots, animated-water metadata.
- Actual uploaded maps: 5 orthogonal Tiled maps; one 50×50 and four 30×30.
- Map 1: woodland route with river, bridges and elevation (planned Meadow Route).
- Map 2: settlement with paths, buildings, trees and river (selected first village / Verdant Village).
- Map 3: coastal forest and sea.
- Map 4: forest route, river crossings and a small settlement.
- Map 5: woodland ruins / stone structure.
- Prepared bundle path: `MonsterQuest_PunyWorld_Import.zip` (local handoff package; not a GitHub commit).
- License reference: https://creativecommons.org/publicdomain/zero/1.0/

## Required matching player/NPC sprites — same creator and visual family

Free 16x16 Puny Character Sprites by Shade:
https://merchant-shade.itch.io/16x16-puny-characters

- Creator listing identifies CC0 1.0 Universal and says no generative AI was used.
- Includes idle, walk, sword/bow/staff/throw attacks, hurt and death animations.
- Character sprites are authored on 32×32 canvases but designed to fit a 16×16 space.
- Listing provides `Puny-Characters.zip` (498 kB).
- Not yet downloaded or imported. Needed to supply an actual controllable player and matching actors; the uploaded Puny World tileset itself contains no player character sheet.

## Other free candidates — not approved for integration

1. Mini Meadow — 16x16 Pixel-Art Tileset (CC0): https://myobln.itch.io/game-assets
   - Candidate for nature details only after checking the actual PNGs and ensuring the visual style matches Puny World.
2. Wheatfields Tileset: https://getassetpack.com/asset/oga-wheatfields-tileset
   - Listed as free, CC0, 16x16, top-down; requires visual QA.
3. Wafu Town 16x16: https://keimori-lab.itch.io/wafu-town-16x16-tileset
   - Excluded: creator discloses AI-assisted/code-generated graphics.

## Explicitly rejected — do not ask the user to pay

- Mossvale 16x16 Tileset: https://kestrelwick.itch.io/mossvale-16x16-tileset — current listing requires a minimum purchase of US$5.99.
- reodesuxz Forest and Village / Desert Town / Winter Forest packs — do not rely on these where the user's download flow prompts payment.
- TheTogi Starter Village and Pixel Dungeon — excluded because the creator discloses AI-assisted procedural/code art; Pixel Dungeon is also paid.

## Pending production assets
- Player hero and NPC sprite sheets (Puny Characters pack is the matching free candidate above).
- Original Monster Quest battle sprites for mq001–mq150. Database sprite paths alone are not image assets.
- Hand-authored cave/ruins tileset if map 5 is not suitable after playtesting.
- Indoor/lab/shop/healing-center tileset.
- UI icons, battle effects, music and SFX with verified licenses.

## Import / QA checklist
- Keep original PNG, TSX, TMJ and license/provenance record.
- Verify image dimensions, alpha, 16px grid, animation frame order and Tiled metadata.
- Embed external TSX tileset metadata in Tiled JSON if required by Phaser; retain original TSX in the source archive.
- Use uncompressed Tiled layer data compatible with Phaser 3.90.
- Audit solid tiles and add explicit `collides: true` properties; keep roofs/canopies above the player.
- Preserve 16px source pixels; use nearest-neighbour integer scaling only.
