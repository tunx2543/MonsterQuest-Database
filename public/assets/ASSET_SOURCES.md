# Monster Quest — asset source register

Research updated: 2026-12-24

## Production rules
- Target style: original 16x16 top-down pixel-art RPG, crisp pixels, one coherent palette per region.
- Use actual creator-supplied PNG files and editable Tiled maps. No code-generated drawing, AI-generated images, ripped Pokémon art, or unlicensed commercial assets.
- Preserve original readme/license. Do not redistribute raw asset packs as a standalone download.
- Status below is research/selection only. **No asset ZIP/PNG has yet been downloaded into this repository or imported into Phaser.**

## Primary world family candidate — reodesuxz (16x16, free commercial use)

Creator listings state that the packs are free for personal and commercial projects, require no attribution, prohibit reselling/redistributing raw files, support Tiled/Phaser, and disclose that no generative AI was used.

1. Forest and Village: https://reodesuxz.itch.io/free-pixel-top-down-forest-and-village-tileset-16x16
   - 129 tiles/sprites: grass, tall grass, dirt, sand, cobblestone, 3-frame animated water, shore edges, bridges, house pieces, trees, plants, props, villagers and animals.
   - Includes transparent PNGs, spritesheet JSON and a sample village scene.
   - Planned use: starter village outskirts and first meadow route.
2. Winter Forest Village: https://reodesuxz.itch.io/free-pixel-top-down-winter-forest-village-tileset-16x16
   - 181 sprites: snow/ice terrain, frozen pond, cabins, market, winter props, villagers/animals and sample scene.
   - Planned use: late-game snow region.
3. Desert Town and Oasis: https://reodesuxz.itch.io/free-pixel-top-down-desert-town-and-oasis-tileset-16x16
   - 97 tiles/sprites: sand, dunes, adobe buildings, bazaar, oasis, pyramid, props, villagers, camel, scorpion, sand snake, vulture, lizard and donkey.
   - Includes transparent PNGs, spritesheet JSON, Tiled TSX and sample desert map.
   - Planned use: desert region.

Use these as a candidate family, but inspect the actual downloads side by side before combining. Same creator and tile size do not automatically guarantee every pack version uses identical palettes/outline weights.

## Alternative world family
- Puny World 16x16 by Shade: https://merchant-shade.itch.io/16x16-puny-world
- CC0 1.0 Universal according to the creator listing; creator says no generative AI was used.
- Includes terrain, trees, elevation, dirt paths, animated river/sea, buildings, resource nodes and sample Tiled JSON/TMJ maps.
- Use as an alternative full overworld art direction, not as loose tiles mixed into the reodesuxz family without palette/outline compatibility review.

## Monster and character references (not approved as final roster assets)
- Monster Anim Pack by Cole Foster: https://colefoster.itch.io/monster-anim-pack
  - CC0, 8 monsters, four directions, idle/walk/attack/hurt/death, 64x64 cells, PNG/Aseprite/atlas JSON.
  - Creator says art is rendered by original Python drawing code. Excluded from production because Monster Quest requires actual authored pixel-art assets, not code-drawn art. Technical reference only.
- N3XUS Starter FREE: https://samura133.itch.io/n3xus-starter-free
  - Free commercial use with required credit; 4 heroes, 3 pets, 1 mount and 6 animated monsters with Aseprite JSON.
  - Different 32x32/32x64 style/scale. Do not mix into the 16x16 overworld until visual review; license file must be retained if selected.

## Excluded from production
- TheTogi Starter Village: https://thetogi.itch.io/starter-village-top-down-rpg-pack
  - Has broad world coverage (village, interiors, harbor, castle, graveyard, desert and winter) and Tiled maps, but creator discloses AI-assisted procedural code art. Excluded under the no-code-drawn-art requirement. Reference only.
- TheTogi Pixel Dungeon: https://thetogi.itch.io/pixel-dungeon-tileset-vol1
  - Strong cave/dungeon map data and animations, but creator discloses procedural code art assisted by an LLM and the full pack is paid. Excluded from production. Need a hand-authored licensed cave set.

## Pending asset gaps
- Player hero sheet: 16x16 or consistent 32x32 family, four directions, idle/walk.
- Original NPC sheets with stable foot anchor.
- Original Monster Quest designs for mq001–mq150. Database sprite paths alone are not image assets.
- Hand-authored cave/ruins tileset.
- Indoor/lab/shop/healing-center tileset if the selected world pack does not include matching interiors.
- UI icons, battle effects, capture animation, music and SFX with verified licenses.

## Import checklist
- Download from creator's original listing, not scraped sprite sites.
- Keep original archive, README and license.
- Record creator, URL, license, download date, changes and destination path.
- Inspect dimensions, transparency, native tile size, palette, sprite baseline, animation frame order and Tiled metadata.
- Tiled JSON: embed tileset definitions; use CSV or uncompressed Base64 tile data for Phaser compatibility; name layers exactly as the scene loader expects.
- Use explicit tile property `collides: true` for solid tiles. Keep visual canopy/roof layers above the player and decoration layers non-solid.
- Use nearest-neighbour scaling at integer factors only.
