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

    // Real creator-supplied Puny World tileset and Tiled map.
    this.load.spritesheet("player", ASSETS + "sprites/player.png", { frameWidth: 32, frameHeight: 32 });
    this.load.image("world-tiles", ASSETS + "tilesets/punyworld-overworld-tileset.png");
    this.load.tilemapTiledJSON("world-map", ASSETS + "maps/punyworld/verdant-village.json");

    this.load.on("loaderror", (file: Phaser.Loader.File) => {
      if (["player", "world-tiles", "world-map"].includes(file.key)) {
        const message = file.key === "player"
          ? "ยังขาดไฟล์ตัวละครผู้เล่น public/assets/sprites/player.png — ต้องนำเข้าชุด Puny Characters ก่อน"
          : "ยังขาดไฟล์แผนที่หรือ Tileset Puny World — อัปโหลด PUNY_WORLD_READY_FOR_GITHUB.zip เข้า Repository แล้ว Build ใหม่";
        this.game.events.emit("assets-error", message);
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
    if (!this.textures.exists("player") || !this.textures.exists("world-tiles") || !this.cache.tilemap.exists("world-map")) return;
    this.scene.start("WorldScene");
  }
}
