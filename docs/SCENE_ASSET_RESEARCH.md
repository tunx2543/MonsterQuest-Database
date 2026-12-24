# Monster Quest — scene / tileset asset research

Research date: 2026-12-24

## Target art direction
- Original top-down handheld RPG presentation, 16x16 world tiles, crisp nearest-neighbour pixels.
- Phaser 3 + Tiled JSON maps; do not draw terrain, buildings, characters, or monsters with Canvas / SVG / CSS / procedural code.
- Keep one coherent palette and lighting direction across each map. Use real PNG assets and preserve source license files.
- These packs are environment sources only. They do not provide Monster Quest's original monster roster or grant permission to use Pokémon names, sprites, logos, or maps.

## Recommended sources

### 1. Primary overworld candidate — Puny World 16x16 (CC0)
Source: https://merchant-shade.itch.io/16x16-puny-world
Direct listing mirror: https://getassetpack.com/asset/16x16-puny-world
What it contains: 16x16 grass, trees, elevation, dirt paths, animated rivers and sea, buildings, resource nodes; the listing also says it includes Tiled JSON/TMJ sample maps. The creator marks the pack CC0 and says commercial use and modification are allowed without required attribution.
Why it fits: It is explicitly made for old-school RPGs, uses 16x16 tiles, and has the broadest first-map coverage among the reviewed free CC0 options. Use as the first candidate for the starter village outskirts, meadow route, river crossing, and forest edge.
Caveat: It is a general old-school fantasy overworld, not a verified exact match for any specific Pokémon GBA game. Inspect the original sheet and sample map before production integration; preserve original palette and tile geometry.

### 2. Grass biome alternative — Beast Pixels: Overworld - Grass Biome (CC0)
Source: https://beast-pixels.itch.io/overworld-tileset-grass-biome
Download page: https://beast-pixels.itch.io/overworld-tileset-grass-biome/purchase
What it contains: a 16x16 overworld tileset. The creator states it is CC0 / public domain. The download is a name-your-price ZIP.
Why it fits: A second source for grass-biome terrain where Puny World lacks a needed transition or variation. Do not mix it into the same map unless its palette and outline weight are visually compatible.

### 3. Forest + village expansion — Free Pixel Top-down Forest and Village Tileset (16x16)
Source: https://reodesuxz.itch.io/free-pixel-top-down-forest-and-village-tileset-16x16
What it contains: 129 tiles/sprites on a 16x16 grid: grass, tall grass, dirt, sand, cobblestone, animated water, shore edges, bridges, village roofs/walls/doors/windows, trees, plants, props, villagers and animals; includes PNG sheets and a sample village scene. Listing says free for personal and commercial projects and no attribution required, but says not to resell or redistribute the asset files themselves.
Why it fits: Very useful coverage for a forest route and starter village. License is not stated as CC0, so retain the original license/readme and use only inside the game; do not mirror or redistribute the raw pack separately. Verify the pack's terms at download time.

### 4. Town architecture supplement — Wafu Town 16x16 (CC0)
Source: https://keimori-lab.itch.io/wafu-town-16x16-tileset
What it contains: 50 16x16 tiles for ground/floors, plaster walls, lattice windows, sliding doors, tiled roofs, and grass-to-stone/dirt transitions. Includes PNG, TSX, palette and license text. CC0.
Why it fits: Can supply a compact town-house construction vocabulary. The visual theme is Japanese town architecture; use only if it matches the chosen Monster Quest town design. No NPCs, props, or animations are included.

### 5. Exact Pokémon-like style reference (not a default production asset) — PixelHole's Overworld Tileset
Source: https://getassetpack.com/asset/pixelholes-overworld-tileset
What it contains: small 16x16 top-down overworld set explicitly described as reminiscent of classic Pokémon games. The listing says free for personal/commercial use, but explicitly prohibits reupload/rebranding; the license field is not indexed and must be checked on the original itch.io page before use.
Why it fits: Strong visual reference for the requested old handheld look. Use for style comparison only until the original license is verified. Do not copy Pokémon assets or assume this pack is CC0.

### 6. Indoor tile supplement — Wafu Town / a separate indoor pack required
Wafu includes tatami and wood floor but not a full interior set. Plan a separate CC0 interior tileset for the lab, homes, shop, and healing center. Do not claim indoor scenes are covered by the overworld pack.

## Selection and integration decision
Recommended first production combination:
1. Puny World as the base overworld candidate.
2. Beast Pixels only for missing terrain pieces if visual compatibility is confirmed.
3. Wafu Town only for selected town architecture if its Japanese style fits the final village.
4. Forest/Village 129 pack as an alternative complete art direction, not mixed tile-by-tile without palette review.
5. PixelHole only after verifying the original terms.

Before adding any downloaded art to the repository:
- Download from the creator's original page, not a scraped sprite site.
- Store the original ZIP/readme/license in public/assets/licenses/ or licenses/.
- Record creator, source URL, license, download date, and any modifications in public/assets/ASSET_SOURCES.md.
- Inspect PNG dimensions, transparency, tile size, animation frames, and tileset metadata.
- Build a Tiled map with 16x16 tiles, explicit collision properties, and layers named exactly Ground and Obstacles to match the current Phaser scene loader.
- Keep tileset image key/name and Tiled JSON references consistent with the Phaser BootScene.
- Test every tile edge for seams and ensure animated water frames are played without changing collision geometry.
- Use nearest-neighbour scaling only; never blur, smooth, or resize source sprites.

## Planned scene production order
1. Starter settlement: paths, houses, signposts, NPC standing spaces, interior/lab.
2. First route: tall grass encounter patches, trees, water edge, bridge, route sign.
3. Forest: dense tree canopy, clearings, paths, hidden item points.
4. Cave: separate cave tileset, wall/floor transitions, entrance/exit and collision.
5. Lake / plains / volcanic / snow regions: separate coherent environment packs or commissioned original assets; do not recolor one tileset and present it as a complete new biome.

## Current repository status
The current app expects public/assets/sprites/player.png, public/assets/tilesets/verdant-meadow.png, and public/assets/maps/verdant-meadow.json.
These production files were not present in the repository at the time of this research. Researching a pack does not mean the files have been downloaded, licensed into the project, or tested. Do not show a blank/placeholder map as a finished scene.