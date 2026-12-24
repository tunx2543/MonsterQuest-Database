import Phaser from "phaser";
import { loadSave, saveGame } from "../systems/SaveSystem";
type Direction="up"|"down"|"left"|"right";
type NpcRecord={id:string;name_th:string;name_en:string;role:string;service:string;location_id?:string};
type WalkingNpc={data:NpcRecord;sprite:Phaser.Physics.Arcade.Sprite;label:Phaser.GameObjects.Text;homeX:number;homeY:number;direction:Direction;changeAt:number};
const DIRECTIONS:Direction[]=["down","left","right","up"];

export class WorldScene extends Phaser.Scene {
 private player!:Phaser.Physics.Arcade.Sprite;
 private cursors!:Phaser.Types.Input.Keyboard.CursorKeys;
 private keys!:Record<string,Phaser.Input.Keyboard.Key>;
 private obstacles?:Phaser.Tilemaps.TilemapLayer;
 private held=new Set<Direction>();
 private facing:Direction="down";
 private saveTimer=0;
 private lastSavedX=-1;
 private lastSavedY=-1;
 private npcs:WalkingNpc[]=[];
 private interactKey!:Phaser.Input.Keyboard.Key;
 constructor(){super("WorldScene");}
 create(){
  const map=this.make.tilemap({key:"world-map"});
  const tiles=map.addTilesetImage("punyworld-overworld","world-tiles");
  if(!tiles) throw new Error("Tileset 'punyworld-overworld' is missing from the map.");
  const ground=map.createLayer("Ground",tiles,0,0)??map.createLayer("Tile Layer 1",tiles,0,0);
  const objects=map.createLayer("Objects",tiles,0,0)??map.createLayer("Tile Layer 2",tiles,0,0);
  this.obstacles=map.createLayer("Collision",tiles,0,0)??undefined;
  if(!ground) throw new Error("Puny World map has no ground tile layer.");
  if(objects) objects.setDepth(2);
  if(this.obstacles){this.obstacles.setVisible(false);this.obstacles.setCollisionByProperty({collides:true});}
  this.physics.world.setBounds(0,0,map.widthInPixels,map.heightInPixels);
  const saved=loadSave();
  const spawn=saved.player.map==="verdant-village"?saved.player:{x:240,y:240,map:"verdant-village"};
  this.player=this.physics.add.sprite(spawn.x,spawn.y,"player",0);
  this.player.setSize(10,8).setOffset(3,7).setDepth(10).setCollideWorldBounds(true);
  if(this.obstacles) this.physics.add.collider(this.player,this.obstacles);
  const above=map.createLayer("Above_Player",tiles,0,0)??map.createLayer("Tile Layer 3",tiles,0,0);
  if(above) above.setDepth(20);
  this.createPlayerAnimations();
  this.createNpcs(map,spawn.x,spawn.y);
  this.cameras.main.setBounds(0,0,map.widthInPixels,map.heightInPixels);
  this.cameras.main.startFollow(this.player,true,0.12,0.12);
  this.cameras.main.setZoom(2);
  this.cursors=this.input.keyboard!.createCursorKeys();
  this.keys=this.input.keyboard!.addKeys("W,A,S,D") as Record<string,Phaser.Input.Keyboard.Key>;
  this.interactKey=this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
  this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER);
  this.game.events.on("move-start",this.onMoveStart,this);
  this.game.events.on("move-stop",this.onMoveStop,this);
  this.game.events.on("interact",this.interact,this);
  this.game.events.on("open-menu",this.openMenu,this);
  this.game.events.on("toggle-sound",this.toggleSound,this);
  this.events.once(Phaser.Scenes.Events.SHUTDOWN,()=>{
   this.game.events.off("move-start",this.onMoveStart,this);
   this.game.events.off("move-stop",this.onMoveStop,this);
   this.game.events.off("interact",this.interact,this);
   this.game.events.off("open-menu",this.openMenu,this);
   this.game.events.off("toggle-sound",this.toggleSound,this);
   this.game.events.emit("dialogue-hide");this.savePosition();
  });
  this.savePosition();
  this.game.events.emit("assets-ready");
  this.game.events.emit("save-status",`เข้าสู่ Verdant Village แล้ว — พบ NPC ${this.npcs.length} คน`);
 }
 private createPlayerAnimations(){
  const rows:Record<Direction,number>={down:0,left:1,right:2,up:3};
  for(const direction of Object.keys(rows) as Direction[]){
   const start=rows[direction]*4;
   this.anims.create({key:`walk-${direction}`,frames:this.anims.generateFrameNumbers("player",{start,end:start+3}),frameRate:9,repeat:-1});
  }
 }
 private createNpcs(map:Phaser.Tilemaps.Tilemap,px:number,py:number){
  const records=(this.registry.get("database")?.npcs??[]) as NpcRecord[];
  if(!this.textures.exists("npc")||!records.length) return;
  const points=(map.getObjectLayer("NPC_SPAWNS")?.objects??[]).filter(o=>typeof o.x==="number"&&typeof o.y==="number");
  const fallback=[[px+74,py-42],[px-76,py-36],[px+108,py+48],[px-112,py+64],[px+24,py-112],[px-24,py+118],[px+150,py-90],[px-150,py+105],[px+180,py+95]];
  records.forEach((data,index)=>{
   const point=points[index];const [fx,fy]=fallback[index%fallback.length];
   const x=point?.x??fx;const y=point?.y??fy;
   const sprite=this.physics.add.sprite(x,y,"npc",0);
   sprite.setSize(10,8).setOffset(3,7).setDepth(9).setCollideWorldBounds(true);
   sprite.setTint([0xffffff,0xc5e7ff,0xffd7b5,0xd8f0c4,0xf2c8e9][index%5]);
   if(this.obstacles)this.physics.add.collider(sprite,this.obstacles);
   this.physics.add.collider(this.player,sprite);
   const label=this.add.text(x,y-23,data.name_th,{fontFamily:"sans-serif",fontSize:"10px",color:"#fff4c7",stroke:"#17241b",strokeThickness:3,align:"center"}).setOrigin(0.5,1).setDepth(30);
   this.npcs.push({data,sprite,label,homeX:x,homeY:y,direction:DIRECTIONS[index%4],changeAt:this.time.now+700+(index*173)%1200});
   const rows:Record<Direction,number>={down:0,left:1,right:2,up:3};
   for(const dir of DIRECTIONS){const row=rows[dir];this.anims.create({key:`npc-${index}-walk-${dir}`,frames:this.anims.generateFrameNumbers("npc",{start:row*4,end:row*4+3}),frameRate:7,repeat:-1});}
  });
 }
 update(_time:number,delta:number){
  const direction=this.currentDirection();const speed=92;let vx=0,vy=0;
  if(direction){this.facing=direction;if(direction==="up")vy=-speed;if(direction==="down")vy=speed;if(direction==="left")vx=-speed;if(direction==="right")vx=speed;this.player.anims.play(`walk-${direction}`,true);}
  else{this.player.anims.stop();const idle=({down:0,left:4,right:8,up:12} as Record<Direction,number>)[this.facing];this.player.setFrame(idle);}
  this.player.setVelocity(vx,vy);this.updateNpcs(_time);
  if(Phaser.Input.Keyboard.JustDown(this.interactKey))this.interact();
  this.saveTimer+=delta;if(this.saveTimer>=500){this.saveTimer=0;this.savePosition();}
 }
 private updateNpcs(now:number){
  for(const [index,npc] of this.npcs.entries()){
   const dx=npc.sprite.x-npc.homeX,dy=npc.sprite.y-npc.homeY;
   if(now>=npc.changeAt||Math.abs(dx)>34||Math.abs(dy)>34){
    if(Math.abs(dx)>34)npc.direction=dx>0?"left":"right";
    else if(Math.abs(dy)>34)npc.direction=dy>0?"up":"down";
    else npc.direction=DIRECTIONS[Phaser.Math.Between(0,3)];
    npc.changeAt=now+Phaser.Math.Between(850,2100);
   }
   const speed=22;const v:Record<Direction,[number,number]>={up:[0,-speed],down:[0,speed],left:[-speed,0],right:[speed,0]};
   npc.sprite.setVelocity(...v[npc.direction]);npc.sprite.anims.play(`npc-${index}-walk-${npc.direction}`,true);
   npc.label.setPosition(npc.sprite.x,npc.sprite.y-22);
   npc.label.setColor(Phaser.Math.Distance.Between(this.player.x,this.player.y,npc.sprite.x,npc.sprite.y)<34?"#fff08a":"#fff4c7");
  }
 }
 private currentDirection():Direction|null{
  if(this.held.has("up")||this.cursors.up.isDown||this.keys.W.isDown)return"up";
  if(this.held.has("down")||this.cursors.down.isDown||this.keys.S.isDown)return"down";
  if(this.held.has("left")||this.cursors.left.isDown||this.keys.A.isDown)return"left";
  if(this.held.has("right")||this.cursors.right.isDown||this.keys.D.isDown)return"right";
  return null;
 }
 private onMoveStart(direction:Direction){this.held.add(direction);}
 private onMoveStop(direction:Direction){this.held.delete(direction);}
 private interact(){
  const nearby=this.npcs.map(npc=>({npc,distance:Phaser.Math.Distance.Between(this.player.x,this.player.y,npc.sprite.x,npc.sprite.y)})).filter(item=>item.distance<58).sort((a,b)=>a.distance-b.distance)[0];
  if(!nearby){this.game.events.emit("save-status","ไม่มีคนอยู่ใกล้พอที่จะพูดคุย");return;}
  const n=nearby.npc.data;
  this.game.events.emit("dialogue-show",n.name_th,n.service,n.role);
 }
 private openMenu(){this.game.events.emit("save-status","เมนูเกม — ระบบทีมและกระเป๋าจะเพิ่มในขั้นถัดไป");}
 private toggleSound(){this.game.events.emit("save-status","ระบบเสียงจะเปิดใช้เมื่อเพิ่มไฟล์เสียงจริง");}
 private savePosition(){
  if(!this.player)return;const x=Math.round(this.player.x),y=Math.round(this.player.y);
  if(x===this.lastSavedX&&y===this.lastSavedY)return;
  try{const save=loadSave();save.player={x,y,map:"verdant-village"};saveGame(save);this.lastSavedX=x;this.lastSavedY=y;this.game.events.emit("save-status","บันทึกตำแหน่งแล้ว");}
  catch{this.game.events.emit("save-status","บันทึกไม่ได้ — ตรวจสอบพื้นที่จัดเก็บของเบราว์เซอร์");}
 }
}
