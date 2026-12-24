import Phaser from "phaser";
import { loadSave, saveGame } from "../systems/SaveSystem";

type Direction = "up" | "down" | "left" | "right";

export class WorldScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private obstacles?: Phaser.Tilemaps.TilemapLayer;
  private held = new Set<Direction>();
  private facing: Direction = "down";
  private saveTimer = 0;
  private lastSavedX = -1;
  private lastSavedY = -1;

  constructor() { super("WorldScene"); }

  create() {
    const map = this.make.tilemap({ key: "world-map" });
    const tiles = map.addTilesetImage("punyworld-overworld", "world-tiles");
    if (!tiles) throw new Error("Tileset 'punyworld-overworld' is missing from the map.");

    const ground = map.createLayer("Ground", tiles, 0, 0)
      ?? map.createLayer("Tile Layer 1", tiles, 0, 0);
    const objects = map.createLayer("Objects", tiles, 0, 0)
      ?? map.createLayer("Tile Layer 2", tiles, 0, 0);
    this.obstacles = map.createLayer("Collision", tiles, 0, 0) ?? undefined;
    if (!ground) throw new Error("Puny World map has no ground tile layer.");
    if (objects) objects.setDepth(2);
    if (this.obstacles) {
      this.obstacles.setVisible(false);
      this.obstacles.setCollisionByProperty({ collides: true });
    }
    this.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

    const saved = loadSave();
    const spawn = saved.player.map === "verdant-village"
      ? saved.player
      : { x: 240, y: 240, map: "verdant-village" };
    this.player = this.physics.add.sprite(spawn.x, spawn.y, "player", 0);
    this.player.setSize(18, 14).setOffset(7, 16);
    this.player.setDepth(10);
    this.player.setCollideWorldBounds(true);
    if (this.obstacles) this.physics.add.collider(this.player, this.obstacles);

    const above = map.createLayer("Above_Player", tiles, 0, 0)
      ?? map.createLayer("Tile Layer 3", tiles, 0, 0);
    if (above) above.setDepth(20);

    this.createPlayerAnimations();
    this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.cameras.main.setZoom(2);

    this.cursors = this.input.keyboard!.createCursorKeys();
    this.keys = this.input.keyboard!.addKeys("W,A,S,D") as Record<string, Phaser.Input.Keyboard.Key>;
    this.game.events.on("move-start", this.onMoveStart, this);
    this.game.events.on("move-stop", this.onMoveStop, this);
    this.game.events.on("interact", this.interact, this);
    this.game.events.on("open-menu", this.openMenu, this);
    this.game.events.on("toggle-sound", this.toggleSound, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.game.events.off("move-start", this.onMoveStart, this);
      this.game.events.off("move-stop", this.onMoveStop, this);
      this.game.events.off("interact", this.interact, this);
      this.game.events.off("open-menu", this.openMenu, this);
      this.game.events.off("toggle-sound", this.toggleSound, this);
      this.savePosition();
    });
    this.savePosition();
    this.game.events.emit("assets-ready");
    this.game.events.emit("save-status", "เข้าสู่ Verdant Village แล้ว");
  }

  private createPlayerAnimations() {
    // Puny Characters uses a 4-column, 4-direction sprite sheet.
    const rows: Record<Direction, number> = { down: 0, left: 1, right: 2, up: 3 };
    for (const direction of Object.keys(rows) as Direction[]) {
      const start = rows[direction] * 4;
      this.anims.create({
        key: `walk-${direction}`,
        frames: this.anims.generateFrameNumbers("player", { start, end: start + 3 }),
        frameRate: 9,
        repeat: -1,
      });
    }
  }

  update(_time: number, delta: number) {
    const direction = this.currentDirection();
    const speed = 92;
    let vx = 0;
    let vy = 0;

    if (direction) {
      this.facing = direction;
      if (direction === "up") vy = -speed;
      if (direction === "down") vy = speed;
      if (direction === "left") vx = -speed;
      if (direction === "right") vx = speed;
      this.player.anims.play(`walk-${direction}`, true);
    } else {
      this.player.anims.stop();
      const idleStart = ({ down: 0, left: 4, right: 8, up: 12 } as Record<Direction, number>)[this.facing];
      this.player.setFrame(idleStart);
    }

    // Continuous velocity-based movement replaces the old 16px teleport/step timer.
    this.player.setVelocity(vx, vy);
    this.saveTimer += delta;
    if (this.saveTimer >= 500) {
      this.saveTimer = 0;
      this.savePosition();
    }
  }

  private currentDirection(): Direction | null {
    if (this.held.has("up") || this.cursors.up.isDown || this.keys.W.isDown) return "up";
    if (this.held.has("down") || this.cursors.down.isDown || this.keys.S.isDown) return "down";
    if (this.held.has("left") || this.cursors.left.isDown || this.keys.A.isDown) return "left";
    if (this.held.has("right") || this.cursors.right.isDown || this.keys.D.isDown) return "right";
    return null;
  }

  private onMoveStart(direction: Direction) { this.held.add(direction); }
  private onMoveStop(direction: Direction) { this.held.delete(direction); }
  private interact() { this.game.events.emit("save-status", "ไม่มีสิ่งที่โต้ตอบได้ใกล้ตัว"); }
  private openMenu() { this.game.events.emit("save-status", "เมนูเกม — ระบบทีมและกระเป๋าจะเพิ่มในขั้นถัดไป"); }
  private toggleSound() { this.game.events.emit("save-status", "ระบบเสียงจะเปิดใช้เมื่อเพิ่มไฟล์เสียงจริง"); }

  private savePosition() {
    if (!this.player) return;
    const x = Math.round(this.player.x);
    const y = Math.round(this.player.y);
    if (x === this.lastSavedX && y === this.lastSavedY) return;
    try {
      const save = loadSave();
      save.player = { x, y, map: "verdant-village" };
      saveGame(save);
      this.lastSavedX = x;
      this.lastSavedY = y;
      this.game.events.emit("save-status", "บันทึกตำแหน่งแล้ว");
    } catch {
      this.game.events.emit("save-status", "บันทึกไม่ได้ — ตรวจสอบพื้นที่จัดเก็บของเบราว์เซอร์");
    }
  }
}
