import Phaser from "phaser";

const DB = "https://raw.githubusercontent.com/tunx2543/MonsterQuest-Database/main/database/";
const ASSETS = `${import.meta.env.BASE_URL}assets/`;

export class BootScene extends Phaser.Scene {
  constructor() { super("BootScene"); }

  preload() {
    this.load.json("monsters", DB + "monsters.json");
    this.load.json("elements", DB + "elements.json");
    this.load.json("skills", DB + "skills.json");
    this.load.json("evolutions", DB + "evolutions.json");
    this.load.json("regions", DB + "regions.json");
    this.load.json("locations", DB + "locations.json");
    this.load.json("encounters", DB + "encounters.json");
    this.load.json("characters", DB + "characters.json");
    this.load.json("npcs", DB + "npcs.json");
    this.load.json("monsterEcology", DB + "monster_ecology.json");

    // Load only original, licensed PNG/Tiled files. Never synthesize replacement art.
    this.load.spritesheet("player", ASSETS + "sprites/player.png", { frameWidth: 32, frameHeight: 32 });
    this.load.image("world-tiles", ASSETS + "tilesets/verdant-meadow.png");
    this.load.tilemapTiledJSON("world-map", ASSETS + "maps/verdant-meadow.json");

    this.load.on("loaderror", (file: Phaser.Loader.File) => {
      if (["player", "world-tiles", "world-map"].includes(file.key)) {
        this.game.events.emit(
          "assets-error",
          "ยังไม่สามารถเข้าโลกเกมได้: ต้องนำเข้าไฟล์ PNG ตัวละคร, tileset และแผนที่ Tiled จริงใน public/assets ก่อน (ไม่มีภาพ placeholder หรือภาพวาดจากโค้ด)"
        );
      }
    });
  }

  create() {
    const monsters = this.cache.json.get("monsters") as unknown[];
    const elements = this.cache.json.get("elements") as unknown[];
    const skills = this.cache.json.get("skills") as unknown[];
    const evolutions = this.cache.json.get("evolutions") as unknown[];
    const regions = this.cache.json.get("regions") as unknown[];
    const locations = this.cache.json.get("locations") as unknown[];
    const encounters = this.cache.json.get("encounters") as unknown[];
    const characters = this.cache.json.get("characters") as unknown[];
    const npcs = this.cache.json.get("npcs") as unknown[];
    const monsterEcology = this.cache.json.get("monsterEcology") as unknown[];
    this.registry.set("database", { monsters, elements, skills, evolutions, regions, locations, encounters, characters, npcs, monsterEcology });
    if (!this.textures.exists("player") || !this.cache.tilemap.exists("world-map")) return;
    this.scene.start("WorldScene");
  }
}
