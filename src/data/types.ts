export interface PetStat {
  value: number;
  bonus?: number;
}

export interface PetBadge {
  label: string;
  color: "purple" | "blue" | "cyan" | "orange" | "green" | "gray";
}

export interface PetSkill {
  icon: string;
  name: string;
  power: number;
  pp: string;
  type: "skill" | "resistance";
}

export interface Pet {
  id: number;
  name: string;
  gender: "male" | "female" | "unknown";
  level: number;
  avatarColor: string;
  avatarEmoji: string;
  isActive: boolean;
  type: string[];
  nature: string;
  talent: number;
  trait: string;
  stats: {
    attack?: PetStat;
    defense?: PetStat;
    spAttack?: PetStat;
    spDefense?: PetStat;
    speed?: PetStat;
    hp?: PetStat;
  };
  badges: PetBadge[];
  skills: PetSkill[];
  resistances: PetSkill[];
}
