# Monster Quest — required original art assets

The game deliberately does not draw placeholder art with code. Add licensed, original pixel-art PNG assets here:

- `sprites/player.png`: 32×32 frames, 4 directional rows (down, left, right, up), walking frames in each row.
- `tilesets/verdant-meadow.png`: 16×16 or 32×32 GBA-style outdoor tiles; Tiled tileset name must be `verdant-meadow`.
- `maps/verdant-meadow.json`: Tiled JSON map with `Ground` and `Obstacles` layers; obstacle tiles have property `collides: true`.
- `monsters/mq001.png` … `mq150.png`: original monster portraits/sprites; no third-party copyrighted characters.

Keep source files and license/attribution in `licenses/`. Do not use scraped Pokémon sprites or commercial assets without permission.
