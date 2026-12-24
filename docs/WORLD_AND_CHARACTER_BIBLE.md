# Monster Quest — World & Character Bible

## Core premise
The continent of Asterra is sustained by six ecological regions. Monsters are native wildlife with elemental adaptations; they are not simply combat units. A chain of unstable Prism Crystals has begun disrupting habitats, migration and evolution. The player is a new field researcher who partners with monsters, records discoveries and helps restore regional balance.

## Design rules
- Original names, silhouettes, lore, characters and locations; do not reproduce Pokémon names, sprites, maps, dialogue, logos or signature designs.
- Every species needs a readable silhouette, ecological niche, behavior, habitat, encounter conditions, evolution logic and battle role.
- Regional progression should introduce one new mechanic at a time: capture, status, weather, traversal, environmental puzzles, then rare encounters.
- Each region needs a safe hub, one optional exploration loop, one story route, one dungeon or landmark and a clear connection to the next region.
- Story characters have a motivation, a conflict, a relationship to the region and dialogue that changes with quest state.
- Asset files must be imported original/licensed pixel art. Runtime code may load and animate assets but must not draw replacement art.

## Main arc
1. Firstlight: choose a starter partner; learn movement, interaction, capture and healing.
2. Verdant Meadow / Whispering Woods: investigate disappearing habitat markers and meet Ranger Mesa.
3. Azure Lake: restore the water-current mechanism; challenge Kiran and unlock boat travel.
4. Thunder Plains: repair storm beacons; challenge Wayu and reveal the Prism disturbance.
5. Ember Ridge: investigate mining activity and confront the consequences of forced crystal extraction.
6. Frostpeak: uncover the origin of the Prism network and challenge Irin.
7. Deep Ember Crater: confront Professor Veil; resolve the crisis through research, trust and ecological restoration.

## Region progression
See database/regions.json and database/locations.json. Region encounter tables are in database/encounters.json. These are initial game-design values and require playtesting for balance.

## Characters
See database/characters.json and database/npcs.json. Dialogue keys are stable identifiers for later localization and quest-state scripting.

## Map production standard
Use Tiled orthogonal maps with 16x16 or 16x16 base tiles, layers named Ground, Ground_Decoration, Obstacles, Above_Player, Collision, and Objects. Use object layers for spawn points, exits, NPCs, interactables and encounter zones. Add custom properties such as collides, encounterTable, transitionTo, questId, and interactionId. Keep collision and visual layers separate. Export JSON with embedded tilesets or a supported external-tileset workflow.
