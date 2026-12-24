import type { Monster } from "./Database";
export type BattleUnit={monster:Monster;level:number;hp:number};
export type BattleResult={damage:number;critical:boolean;effectiveness:number;fainted:boolean};
const TYPE_ADVANTAGE:Record<string,string[]>={FIRE:["GRASS","ICE","BUG","STEEL"],WATER:["FIRE","GROUND","ROCK"],GRASS:["WATER","GROUND","ROCK"],ELECTRIC:["WATER","FLYING"],ICE:["GRASS","GROUND","FLYING","DRAGON"],FIGHTING:["NORMAL","ICE","ROCK","DARK","STEEL"],GROUND:["FIRE","ELECTRIC","POISON","ROCK","STEEL"],FLYING:["GRASS","FIGHTING","BUG"],PSYCHIC:["FIGHTING","POISON"],BUG:["GRASS","PSYCHIC","DARK"],ROCK:["FIRE","ICE","FLYING","BUG"],GHOST:["PSYCHIC","GHOST"],DRAGON:["DRAGON"],DARK:["PSYCHIC","GHOST"],STEEL:["ICE","ROCK","FAIRY"],FAIRY:["FIGHTING","DRAGON","DARK"]};
export function effectiveness(attackType:string,defendType:string):number{
  if(attackType==="NORMAL"&&defendType==="GHOST")return 0;
  if(defendType==="NORMAL"&&attackType==="GHOST")return 0;
  if(TYPE_ADVANTAGE[attackType]?.includes(defendType))return 2;
  if(TYPE_ADVANTAGE[defendType]?.includes(attackType))return .5;
  return 1;
}
export function attack(attacker:BattleUnit,defender:BattleUnit,power=40,type=attacker.monster.element):BattleResult{
  const a=attacker.monster.base_stats,d=defender.monster.base_stats;
  const physical=a.attack>=a.sp_attack;
  const offense=physical?a.attack:a.sp_attack,defense=Math.max(1,physical?d.defense:d.sp_defense);
  const critical=Math.random()<.0625,eff=effectiveness(type,defender.monster.element);
  const stab=type===attacker.monster.element?1.5:1;
  const variance=.85+Math.random()*.15;
  const damage=eff===0?0:Math.max(1,Math.floor(((((2*attacker.level/5+2)*power*offense/defense)/50)+2)*stab*eff*variance*(critical?1.5:1)));
  defender.hp=Math.max(0,defender.hp-damage);
  return {damage,critical,effectiveness:eff,fainted:defender.hp===0};
}
export function tryCapture(target:BattleUnit,balls:number):boolean{
  if(balls<=0)return false;
  const max=target.monster.base_stats.hp;
  const chance=Math.min(.95,Math.max(.05,(target.monster.capture_rate/255)*(1-(target.hp/max)*.65)));
  return Math.random()<chance;
}
export function grantExperience(unit:BattleUnit,defeated:Monster):number{
  return Math.max(1,Math.floor(defeated.exp_yield*unit.level/7));
}
