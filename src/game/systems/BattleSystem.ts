import type { Monster, Skill } from "./Database";

export type BattleUnit = { monster: Monster; level: number; hp: number };
export type BattleResult = {
  damage: number;
  critical: boolean;
  effectiveness: number;
  fainted: boolean;
  missed?: boolean;
};
export type AttackCategory = "physical" | "special";

// Attacking type -> types it is strong against (2x).
const TYPE_ADVANTAGE: Record<string, string[]> = {
  FIRE: ["GRASS", "ICE", "BUG", "STEEL"],
  WATER: ["FIRE", "GROUND", "ROCK"],
  GRASS: ["WATER", "GROUND", "ROCK"],
  ELECTRIC: ["WATER", "FLYING"],
  ICE: ["GRASS", "GROUND", "FLYING", "DRAGON"],
  FIGHTING: ["NORMAL", "ICE", "ROCK", "DARK", "STEEL"],
  POISON: ["GRASS", "FAIRY"],
  GROUND: ["FIRE", "ELECTRIC", "POISON", "ROCK", "STEEL"],
  FLYING: ["GRASS", "FIGHTING", "BUG"],
  PSYCHIC: ["FIGHTING", "POISON"],
  BUG: ["GRASS", "PSYCHIC", "DARK"],
  ROCK: ["FIRE", "ICE", "FLYING", "BUG"],
  GHOST: ["PSYCHIC", "GHOST"],
  DRAGON: ["DRAGON"],
  DARK: ["PSYCHIC", "GHOST"],
  STEEL: ["ICE", "ROCK", "FAIRY"],
  FAIRY: ["FIGHTING", "DRAGON", "DARK"],
};

const IMMUNITIES: Record<string, string[]> = {
  NORMAL: ["GHOST"],
  FIGHTING: ["GHOST"],
  POISON: ["STEEL"],
  GROUND: ["FLYING"],
  ELECTRIC: ["GROUND"],
  PSYCHIC: ["DARK"],
  GHOST: ["NORMAL"],
  DRAGON: ["FAIRY"],
};

export function effectiveness(attackType: string, defendType: string): number {
  if (IMMUNITIES[attackType]?.includes(defendType)) return 0;
  if (TYPE_ADVANTAGE[attackType]?.includes(defendType)) return 2;
  if (TYPE_ADVANTAGE[defendType]?.includes(attackType)) return 0.5;
  return 1;
}

export function combinedEffectiveness(attackType: string, defender: Monster): number {
  const primary = effectiveness(attackType, defender.element);
  const secondary = defender.secondary_element
    ? effectiveness(attackType, defender.secondary_element)
    : 1;
  return primary * secondary;
}

export function attack(
  attacker: BattleUnit,
  defender: BattleUnit,
  power = 40,
  type = attacker.monster.element,
  category: AttackCategory = attacker.monster.base_stats.attack >= attacker.monster.base_stats.sp_attack ? "physical" : "special",
  accuracy = 100,
): BattleResult {
  if (Math.random() * 100 >= accuracy) {
    return { damage: 0, critical: false, effectiveness: combinedEffectiveness(type, defender.monster), fainted: false, missed: true };
  }

  const a = attacker.monster.base_stats;
  const d = defender.monster.base_stats;
  const offense = category === "physical" ? a.attack : a.sp_attack;
  const defense = Math.max(1, category === "physical" ? d.defense : d.sp_defense);
  const critical = Math.random() < 0.0625;
  const eff = combinedEffectiveness(type, defender.monster);
  const stab = type === attacker.monster.element || type === attacker.monster.secondary_element ? 1.5 : 1;
  const variance = 0.85 + Math.random() * 0.15;
  const damage = eff === 0
    ? 0
    : Math.max(1, Math.floor(((((2 * attacker.level / 5 + 2) * power * offense / defense) / 50) + 2) * stab * eff * variance * (critical ? 1.5 : 1)));

  defender.hp = Math.max(0, defender.hp - damage);
  return { damage, critical, effectiveness: eff, fainted: defender.hp === 0 };
}

export function attackWithSkill(attacker: BattleUnit, defender: BattleUnit, skill: Skill): BattleResult {
  const power = typeof skill.power === "number" ? skill.power : 40;
  const accuracy = typeof skill.accuracy === "number" ? skill.accuracy : 100;
  const type = typeof skill.element === "string" ? skill.element : attacker.monster.element;
  const category: AttackCategory = skill.category === "special" ? "special" : "physical";
  return attack(attacker, defender, power, type, category, accuracy);
}

export function tryCapture(target: BattleUnit, balls: number): boolean {
  if (balls <= 0 || target.hp <= 0) return false;
  const max = Math.max(1, target.monster.base_stats.hp);
  const chance = Math.min(0.95, Math.max(0.05, (target.monster.capture_rate / 255) * (1 - (target.hp / max) * 0.65)));
  return Math.random() < chance;
}

export function grantExperience(unit: BattleUnit, defeated: Monster): number {
  return Math.max(1, Math.floor(defeated.exp_yield * unit.level / 7));
}
