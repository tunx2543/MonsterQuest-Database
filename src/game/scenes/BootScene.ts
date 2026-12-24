import Phaser from "phaser";

const BASE = import.meta.env.BASE_URL;
const DB = `${BASE}database/`;
const ASSETS = `${BASE}assets/`;

export class BootScene extends Phaser.Scene {
  constructor() { super("BootScene"); }

  preload() {
    // Load game data from the same GitHub Pages origin to avoid slow or rate-limited
    // cross-origin requests to raw.githubusercontent.com.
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

    this.load.spritesheet("player", ASSETS + "sprites/player.png", { frameWidth: 16, frameHeight: 16 });
    this.load.spritesheet("npc", ASSETS + "sprites/npc.png", { frameWidth: 16, frameHeight: 16 });
    this.load.image("world-tiles", ASSETS + "tilesets/punyworld-overworld-tileset.png");
    this.load.tilemapTiledJSON("world-map", ASSETS + "maps/punyworld/verdant-village.json");

    this.load.on("loaderror", (file: Phaser.Loader.File) => {
      const critical = ["player", "npc", "world-tiles", "world-map"];
      const message = critical.includes(file.key)
        ? "โหลดภาพตัวละครหรือแผนที่ไม่สำเร็จ กรุณารีเฟรชหน้าเกมอีกครั้ง"
        : `โหลดข้อมูลเกมไม่สำเร็จ: ${file.key} กรุณาตรวจสอบการเผยแพร่ไฟล์เกม`;
      this.game.events.emit("assets-error", message);
    });

    this.load.once("complete", () => {
      const missing = !this.textures.exists("player") || !this.textures.exists("npc") ||
        !this.textures.exists("world-tiles") ||
        !this.cache.tilemap.exists("world-map");
      if (missing) this.game.events.emit("assets-error", "ไฟล์แผนที่หรือภาพตัวละครไม่ครบ กรุณารีเฟรชอีกครั้ง");
    });
  }

  create() {
    const requiredData = ["monsters", "elements", "skills", "evolutions", "regions", "locations", "encounters", "characters", "npcs", "monsterEcology"];
    const missingData = requiredData.filter((key) => !this.cache.json.exists(key));
    if (missingData.length) {
      this.game.events.emit("assets-error", "โหลดฐานข้อมูลไม่ครบ: " + missingData.join(", "));
      return;
    }

    const database = Object.fromEntries(requiredData.map((key) => [key, this.cache.json.get(key)]));
    this.registry.set("database", database);
    if (!this.textures.exists("player") || !this.textures.exists("npc") || !this.textures.exists("world-tiles") || !this.cache.tilemap.exists("world-map")) {
      this.game.events.emit("assets-error", "ไฟล์แผนที่หรือภาพตัวละครไม่ครบ กรุณารีเฟรชอีกครั้ง");
      return;
    }
    this.scene.start("WorldScene");
  }
}
