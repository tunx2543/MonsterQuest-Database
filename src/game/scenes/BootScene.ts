import Phaser from "phaser";

const DB = "https://raw.githubusercontent.com/tunx2543/MonsterQuest-Database/main/database/";

export class BootScene extends Phaser.Scene {
  constructor() { super("BootScene"); }

  preload() {
    this.load.json("monsters", DB + "monsters.json");
    this.load.json("elements", DB + "elements.json");
    this.load.json("skills", DB + "skills.json");
    this.load.json("evolutions", DB + "evolutions.json");

    // Real pixel-art files belong here. No placeholder graphics are generated in code.
    this.load.spritesheet("player", "/assets/sprites/player.png", { frameWidth: 32, frameHeight: 32 });
    this.load.image("world-tiles", "/assets/tilesets/verdant-meadow.png");
    this.load.tilemapTiledJSON("world-map", "/assets/maps/verdant-meadow.json");

    this.load.on("loaderror", (file: Phaser.Loader.File) => {
      if (["player", "world-tiles", "world-map"].includes(file.key)) {
        this.game.events.emit("assets-error", "ยังขาดไฟล์ภาพฉากและตัวละครจริงในโฟลเดอร์ public/assets — ระบบจะไม่ใช้ภาพวาดจากโค้ดแทน");
      }
    });
  }

  create() {
    const monsters = this.cache.json.get("monsters") as unknown[];
    const elements = this.cache.json.get("elements") as unknown[];
    const skills = this.cache.json.get("skills") as unknown[];
    const evolutions = this.cache.json.get("evolutions") as unknown[];
    this.registry.set("database", { monsters, elements, skills, evolutions });
    if (!this.textures.exists("player") || !this.cache.tilemap.exists("world-map")) return;
    this.scene.start("WorldScene");
  }
}
