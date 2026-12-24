import Phaser from "phaser";
import { loadSave, saveGame } from "../systems/SaveSystem";

type Direction = "up" | "down" | "left" | "right";

export class WorldScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private obstacles?: Phaser.Tilemaps.TilemapLayer;
  private held = new Set<Direction>();
  private moveCooldown = 0;

  constructor() { super("WorldScene"); }

  create() {
    const map = this.make.tilemap({ key: "world-map" });
    const tiles = map.addTilesetImage("punyworld-overworld", "world-tiles");
    if (!tiles) throw new Error("Tileset 'punyworld-overworld' is missing from the map.");

    // Support both the project's named layers and the original Puny World sample-map layers.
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
    if (this.obstacles) this.physics.add.collider(this.player, this.obstacles);

    // Original sample maps use generic Tiled layer names; render their third layer above the player.
    const above = map.createLayer("Above_Player", tiles, 0, 0)
      ?? map.createLayer("Tile Layer 3", tiles, 0, 0);
    if (above) above.setDepth(20);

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

  update(_time: number, delta: number) {
    this.moveCooldown = Math.max(0, this.moveCooldown - delta);
    if (this.moveCooldown > 0) return;
    const direction = this.currentDirection();
    if (!direction) return;
    this.moveOneTile(direction);
  }

  private currentDirection(): Direction | null {
    if (this.held.has("up") || this.cursors.up.isDown || this.keys.W.isDown) return "up";
    if (this.held.has("down") || this.cursors.down.isDown || this.keys.S.isDown) return "down";
    if (this.held.has("left") || this.cursors.left.isDown || this.keys.A.isDown) return "left";
    if (this.held.has("right") || this.cursors.right.isDown || this.keys.D.isDown) return "right";
    return null;
  }

  private moveOneTile(direction: Direction) {
    const vectors: Record<Direction, { x: number; y: number; frame: number }> = {
      down: { x: 0, y: 16, frame: 0 }, left: { x: -16, y: 0, frame: 4 },
      right: { x: 16, y: 0, frame: 8 }, up: { x: 0, y: -16, frame: 12 },
    };
    const vector = vectors[direction];
    this.player.setFrame(vector.frame);
    const nextX = this.player.x + vector.x;
    const nextY = this.player.y + vector.y;

    const samples = [
      [nextX - 7, nextY - 5], [nextX + 7, nextY - 5],
      [nextX - 7, nextY + 5], [nextX + 7, nextY + 5],
    ];
    const blockedByTile = samples.some(([x, y]) =>
      this.obstacles?.getTileAtWorldXY(x, y, true)?.collides === true
    );
    const blockedByBody = this.physics.overlapRect(nextX - 7, nextY - 5, 14, 10, true, true)
      .some((body) => body.gameObject !== this.player);

    if (!blockedByTile && !blockedByBody) {
      this.player.setPosition(nextX, nextY);
      this.savePosition();
    }
    this.moveCooldown = 135;
  }

  private onMoveStart(direction: Direction) { this.held.add(direction); }
  private onMoveStop(direction: Direction) { this.held.delete(direction); }
  private interact() { this.game.events.emit("save-status", "ไม่มีสิ่งที่โต้ตอบได้ใกล้ตัว"); }
  private openMenu() { this.game.events.emit("save-status", "เมนูเกม — ระบบทีมและกระเป๋าจะเพิ่มในขั้นถัดไป"); }
  private toggleSound() { this.game.events.emit("save-status", "ระบบเสียงจะเปิดใช้เมื่อเพิ่มไฟล์เสียงจริง"); }

  private savePosition() {
    try {
      const save = loadSave();
      save.player = { x: this.player.x, y: this.player.y, map: "verdant-village" };
      saveGame(save);
      this.game.events.emit("save-status", "บันทึกตำแหน่งแล้ว");
    } catch {
      this.game.events.emit("save-status", "บันทึกไม่ได้ — ตรวจสอบพื้นที่จัดเก็บของเบราว์เซอร์");
    }
  }
}
