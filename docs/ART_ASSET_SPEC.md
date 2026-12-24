# Monster Quest — Art asset specification

The game renderer must display imported image assets. Do not create characters, monsters, maps, tiles, effects, or battle backgrounds with Canvas drawing commands, SVG primitives, CSS shapes, or procedural pixel generation.

## Required original art files
- `public/assets/sprites/player.png`: 32×32 frame cells, 4 directions, idle/walk frames; transparent background.
- `public/assets/tilesets/verdant-meadow.png`: 16×16 tiles, seamless GBA-style grass, paths, water, trees, cliffs, fences and buildings.
- `public/assets/maps/verdant-meadow.json`: Tiled JSON map using tileset name `verdant-meadow`, layers `Ground` and `Obstacles`; collision tiles carry boolean property `collides=true`.
- `public/assets/monsters/mq001.png` through `mq150.png`: original monster sprites with transparent backgrounds.
- Battle UI and environment backgrounds are imported PNG assets, not generated shapes.

## Visual direction
Top-down 2D 16-bit handheld RPG presentation, crisp nearest-neighbour pixels, limited coordinated palettes, readable silhouettes, consistent 32px character scale and 16px environment grid. Original designs only; do not copy Pokémon characters, logos, maps, or proprietary sprites.

## Performance
Load maps and sprite atlases by region; keep pixelArt and roundPixels enabled; avoid runtime image resizing; use nearest-neighbour rendering; lazy-load monster art when entering battle or opening the Pokédex.
