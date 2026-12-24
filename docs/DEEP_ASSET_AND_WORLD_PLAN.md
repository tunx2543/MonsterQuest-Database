# Monster Quest — Deep Asset & World Production Plan

Updated: 2026-12-24

## Visual direction and hard constraints

- Target: classic handheld-era top-down monster-catching RPG, 16x16 world grid, readable 2D pixel art.
- Use original downloadable PNG art and hand-authored Tiled maps. Do not generate terrain, characters, buildings, monsters, UI art or sprite pixels procedurally in code.
- Preserve native pixel dimensions and palette. Runtime scaling must be integer nearest-neighbour; no smoothing, blur, AI upscaling or resampling.
- Do not use Pokémon sprites, ripped game graphics, traced sprites, or assets whose commercial license is unclear.
- Do not mix tilesets just because both are 16x16. Compare outline thickness, palette, shadow direction, tile scale, sprite feet baseline and building proportions first.

## Researched asset candidates

### Primary overworld family: reodesuxz (strong fit; free commercial use)

All packs below are listed as 16x16 top-down, support Tiled and Phaser, provide transparent PNGs and native/x4 exports, permit personal and commercial use, require no attribution, and prohibit resale/redistribution of raw files. Their listings say no generative AI was used. Download from the original creator pages and retain the original README/license with the project.

| Region / role | Pack | Contents | Decision |
|---|---|---|---|
| Starter town + first route | [Forest and Village](https://reodesuxz.itch.io/free-pixel-top-down-forest-and-village-tileset-16x16) | 129 tiles: terrain, tall grass, animated water, bridges, houses, trees, props, 6 villagers, 9 animals, sample village scene | Primary candidate |
| Winter route / snow town | [Winter Forest Village](https://reodesuxz.itch.io/free-pixel-top-down-winter-forest-village-tileset-16x16) | 181 sprites: snow/ice autotiles, frozen pond, cabins, market, snowy props, 12 characters/animals, sample scene | Candidate; same creator family |
| Desert town / oasis | [Desert Town and Oasis](https://reodesuxz.itch.io/free-pixel-top-down-desert-town-and-oasis-tileset-16x16) | 97 tiles: sand, dunes, adobe buildings, market, oasis, pyramid, props, villagers, camel, scorpion, snake, vulture, lizard, donkey; Tiled TSX and sample map | Candidate; same creator family |

### Outdoor alternative / benchmark

- [16x16 Puny World by Shade](https://merchant-shade.itch.io/16x16-puny-world): CC0. Creator states no generative AI. Strong terrain, trees, elevation, dirt paths, animated water, buildings and sample Tiled maps. Use as an alternate complete art family or for comparison; do not splice individual tiles into reodesuxz without a visual compatibility test.

### Monster and creature sprites

- [Monster Anim Pack by Cole Foster](https://colefoster.itch.io/monster-anim-pack): CC0, 8 monsters, 4 directions, idle/walk/attack/hurt/death, 64x64 frames, atlas JSON and Aseprite tags. The author states the art is rendered by original Python drawing code. This is **not selected for production** because the project requirement is actual pixel-art assets rather than code-drawn graphics. It may be used only as a technical animation/atlas reference.
- [N3XUS Starter FREE](https://samura133.itch.io/n3xus-starter-free): 6 monsters, 4 characters, 3 pets, 4-direction animation and Aseprite JSON; free commercial use with credit. Art family is 32x32/32x64 and visually distinct from a 16x16 GBA-style world. Keep as a possible reference or standalone alternative, not a direct mix-in until its appearance and license file are reviewed.
- Monster Quest's 150 roster should ultimately use 150 original creature designs with matching idle/attack/hurt/capture/evolution presentation. Existing database sprite paths are placeholders only; third-party monster packs are not substitutes for the roster.

### Dungeon / cave asset status

- [Pixel Dungeon Tileset by TheTogi](https://thetogi.itch.io/pixel-dungeon-tileset-vol1) has 16x16 crypt, sandstone, mossy ruins, ice cave and lava forge themes, Tiled examples and extensive animations. However, the creator explicitly discloses that the art was generated with custom procedural code assisted by an LLM, and the complete pack is paid. **Do not use for production** under the no-code-drawn visual constraint. Its map layering and animation documentation may be consulted only as a technical reference.
- Need a separately licensed, hand-authored cave/dungeon set with matching 16x16 scale before cave implementation. Do not fill this gap with code-generated shapes.

## Planned world map sequence

1. **MQ01 — Verdant Village**: player home, healing house, research/lab, shop, NPC plaza, exit gate, signs, paths, fences and collision.
2. **MQ02 — Meadow Route**: tall grass encounter patches, river, bridge, ledges, trees, signposts, item pickup points and route trainer NPCs.
3. **MQ03 — Forest Shrine**: dense tree canopy, clearings, stumps, mushrooms, hidden item points, one-way passages and forest encounter tables.
4. **MQ04 — Desert Oasis**: sand/dune transitions, oasis water, bazaar, ruins and desert encounter tables.
5. **MQ05 — Frost Village / Snow Route**: snow/ice transitions, frozen lake and winter encounters.
6. **MQ06 — Cave / Ancient Ruins**: pending licensed, visually compatible hand-authored dungeon art.
7. Later: coast/harbor, volcanic region, mountain pass, league/capital and interiors.

Maps should be authored as separate Tiled JSON files, not painted by code. Use 16x16 tiles and a 30x20 or larger visible-world chunk as a design starting point; use connected maps/doors for larger regions.

## Tiled map structure contract

Each map should use finite JSON export first, with embedded tileset definitions and CSV or uncompressed Base64 tile-layer data (Phaser's documented Tiled import does not support compressed tile-layer data). Keep map and tileset image filenames stable.

Recommended named layers (top to bottom):
1. Ground
2. Ground_Details
3. Water_Animated (when applicable)
4. Obstacles (tile property `collides: true`)
5. Below_Player (bridges/low props if needed)
6. Above_Player (tree canopy/roof overlays; depth sorted)
7. Interactables (object layer with stable object IDs and properties)

Use object properties for map transitions, NPC IDs, signs, item pickups, encounter zones, doors and healing points. Use tile collision properties only for solid tiles; do not make the entire decoration layer solid. Add map metadata: mapId, displayName, regionId, musicId, spawnPoint, exits and encounterTableId.

Phaser supports Tiled JSON through `load.tilemapTiledJSON`; add tilesets by matching the Tiled tileset name, create layers by exact layer name, and set collision using a tile custom property such as `collides: true`. See [Phaser 3.90 tilemap API](https://www.phaser.io/oss/docs/api-documentation/3.90.0/class/tilemaps-tilemap) and [Phaser tilemap guide](https://phaser.io/oss/docs/phaser/concepts/tilemaps). Tiled JSON schema: [Tiled JSON Map Format](https://github.com/mapeditor/tiled/blob/master/docs/reference/json-map-format.rst).

## Sprite production standards

### Player and human NPCs
- 16x16 base cell preferred for true GBA-like scale; 4 directional rows: down, left, right, up.
- Keep a consistent feet anchor, shadow footprint and frame count across all actors.
- Idle and walk are minimum; NPC action/gesture optional. Player walk must be tested at integer 2x/3x/4x scaling on mobile.
- Do not force a 32x32 sprite into 16x16 art scale by shrinking; choose a coherent family or author a separate matching sprite.

### Monster roster
- Database IDs mq001–mq150 remain stable.
- Each design needs a unique silhouette, elemental visual language, palette and evolution relationship.
- Minimum production sprite set: overworld/party icon, battle idle, attack pose/effect, fainted state. Animated direction sets can be added after core combat.
- Use a single documented canvas size and baseline for all monsters; do not mix 16x16, 32x32 and 64x64 sheets without an explicit asset adapter.
- Keep atlas metadata (frame rectangle, duration, animation tag, direction, anchor, event frame) beside the PNG.

### Asset QA before import
- Confirm license from the creator's original page and preserve README/license text.
- Inspect PNG dimensions, alpha channel, sheet grid, palette, animation frame order, and whether sample map is editable Tiled data or only a preview image.
- Verify map tileset name, tile dimensions, margin, spacing, firstgid, animation frame tile IDs and collision custom properties.
- Compare sample screenshots side by side at native 1x; reject mixed packs if outlines, saturation, shadows or sprite proportions clash.
- Never overwrite source art. Store original pack files under an archive folder and reference copied working PNGs from public/assets.
- Add source/credit/license record per imported file or pack. Raw asset packs must not be republished as a downloadable asset bundle.

## Repository implementation sequence

1. Resolve GitHub Pages deployment configuration.
2. Acquire original creator downloads and commit only the selected working assets plus license records.
3. Build a Tiled starter village map and meadow route with real art.
4. Validate map loading, camera bounds, collision, depth/overhang, mobile controls and save/warp.
5. Add NPC interaction and map exits.
6. Add encounter zones and battle transitions.
7. Add original Monster Quest creature art and connect the 150 database sprite references.
8. Add caves, desert and winter as separately loaded maps/tilesets.

## Current verified repository state

- TypeScript/Vite build passes on commit `805efc280970253acd9e27316527a38f55eed5f2`.
- GitHub Pages deployment fails at `actions/deploy-pages@v4` with HTTP 404: "Ensure GitHub Pages has been enabled". This is a repository Pages configuration issue, not a TypeScript build failure. In repository Settings → Pages, set Build and deployment source to **GitHub Actions**, then rerun the workflow.
- No production PNG art or finished Tiled maps have yet been imported into `public/assets`. Existing references in BootScene are expected file paths, not proof those assets exist.
