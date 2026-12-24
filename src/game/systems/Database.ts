export type Stats = { hp:number; attack:number; defense:number; sp_attack:number; sp_defense:number; speed:number };
export type Monster = { id:string; family_id:string; name_th:string; name_en:string; stage:number; element:string; secondary_element:string|null; rarity:string; base_stats:Stats; total_stats:number; abilities:string[]; capture_rate:number; exp_yield:number; evolution_level:number|null; evolves_to:string|null; habitat:string; description:string; sprite:string };
export type Skill = { id:string; [key:string]:unknown };
export type GameDatabase = { monsters:Monster[]; elements:unknown[]; skills:Skill[]; evolutions:unknown[]; regions:unknown[]; locations:unknown[]; encounters:unknown[]; characters:unknown[]; npcs:unknown[]; monsterEcology:unknown[] };

const ROOT = "https://raw.githubusercontent.com/tunx2543/MonsterQuest-Database/main/database/";
async function readJson<T>(file:string, signal?:AbortSignal):Promise<T>{
  const response=await fetch(ROOT+file,{signal,cache:"no-cache"});
  if(!response.ok) throw new Error(`โหลดฐานข้อมูล ${file} ไม่สำเร็จ (${response.status})`);
  return response.json() as Promise<T>;
}
export async function loadDatabase(signal?:AbortSignal):Promise<GameDatabase>{
  const [monsters,elements,skills,evolutions,regions,locations,encounters,characters,npcs,monsterEcology]=await Promise.all([
    readJson<Monster[]>("monsters.json",signal),readJson<unknown[]>("elements.json",signal),
    readJson<Skill[]>("skills.json",signal),readJson<unknown[]>("evolutions.json",signal),readJson<unknown[]>("regions.json",signal),
    readJson<unknown[]>("locations.json",signal),readJson<unknown[]>("encounters.json",signal),
    readJson<unknown[]>("characters.json",signal),readJson<unknown[]>("npcs.json",signal),readJson<unknown[]>("monster_ecology.json",signal)
  ]);
  if(monsters.length!==150) throw new Error(`ข้อมูลมอนสเตอร์ไม่ครบ: พบ ${monsters.length}/150`);
  const ids=new Set(monsters.map(m=>m.id));
  for(const monster of monsters){
    if(!monster.id||!monster.name_th||!monster.base_stats||!monster.abilities?.length) throw new Error(`ข้อมูลมอนสเตอร์ ${monster.id||"ไม่ทราบ ID"} ไม่สมบูรณ์`);
    if(monster.evolves_to&&!ids.has(monster.evolves_to)) throw new Error(`ไม่พบข้อมูลวิวัฒนาการของ ${monster.id}`);
  }
  return {monsters,elements,skills,evolutions,regions,locations,encounters,characters,npcs,monsterEcology};
}
