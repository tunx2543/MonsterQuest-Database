import type { Monster } from "./Database";
export type OwnedMonster={id:string;level:number;exp:number;currentHp:number};
export type PlayerSave={version:1;player:{x:number;y:number;map:string};party:OwnedMonster[];storage:OwnedMonster[];items:Record<string,number>;dex:string[];coins:number};
const KEY="monster-quest-save-v1";
export const newSave=():PlayerSave=>({version:1,player:{x:240,y:240,map:"verdant-village"},party:[],storage:[],items:{capture_orb:5,potion:3},dex:[],coins:500});
export function loadSave():PlayerSave{
  try{const raw=localStorage.getItem(KEY);if(!raw)return newSave();const value=JSON.parse(raw) as PlayerSave;
    if(value.version!==1||!value.player||!Array.isArray(value.party)||!Array.isArray(value.storage))return newSave();
    return value;
  }catch{return newSave();}
}
export function saveGame(save:PlayerSave):void{localStorage.setItem(KEY,JSON.stringify(save));}
export function addMonster(save:PlayerSave,monster:Monster):PlayerSave{
  const owned:OwnedMonster={id:monster.id,level:5,exp:0,currentHp:monster.base_stats.hp};
  const party=save.party.length<6?[...save.party,owned]:save.party;
  const storage=save.party.length<6?save.storage:[...save.storage,owned];
  return {...save,party,storage,dex:save.dex.includes(monster.id)?save.dex:[...save.dex,monster.id]};
}
