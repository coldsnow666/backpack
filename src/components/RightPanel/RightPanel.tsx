"use client";

import Badge from "../Badge";
import StatRow from "../StatRow";
import SkillCard from "../SkillCard";
import type { Pet } from "@/data/types";
import styles from "./RightPanel.module.css";

const GENDER_MAP: Record<string, string> = { male: "♂", female: "♀", unknown: "?" };

const STAT_LABELS: { key: keyof Pet["stats"]; label: string }[] = [
  { key: "attack", label: "攻击:" },
  { key: "defense", label: "防御:" },
  { key: "spAttack", label: "特攻:" },
  { key: "spDefense", label: "特防:" },
  { key: "speed", label: "速度:" },
  { key: "hp", label: "体力:" },
];

interface RightPanelProps {
  pet: Pet;
}

export default function RightPanel({ pet }: RightPanelProps) {
  const pairedCount = Math.max(Math.min(pet.skills.length, 2), pet.resistances.length);
  const paired: { skill: Pet["skills"][number] | null; resistance: Pet["resistances"][number] | null }[] = [];
  for (let i = 0; i < pairedCount; i++) {
    paired.push({
      skill: pet.skills[i] ?? null,
      resistance: pet.resistances[i] ?? null,
    });
  }
  const extraSkills = pet.skills.slice(pairedCount);

  return (
    <div className={styles.panel}>
      {/* Pet Name & Type */}
      <div className={styles.header}>
        <div className={styles.nameRow}>
          <span className={styles.genderIcon}>{GENDER_MAP[pet.gender] ?? "?"}</span>
          <span className={styles.petName}>{pet.name}</span>
          {/* <button className={styles.autoSetBtn}>自动设置</button> */}
        </div>
        <div className={styles.typeRow}>
          <div className={styles.typeTag}>
            <img src="/static/normal.png" alt="type" className={styles.typeIcon} />
            {pet.type.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {/* <span className={styles.arrow}>▸</span> */}
        </div>
      </div>

      {/* Basic Info */}
      <div className={styles.infoGrid}>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}> 等级：</span>
          <span className={styles.infoValue}>{pet.level}</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}> 性格：</span>
          <span className={styles.infoValue}>{pet.nature}</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}> 天赋：</span>
          <span className={styles.infoValue}>{pet.talent}</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}> 特性：</span>
          <span className={styles.infoValue}>{pet.trait}</span>
        </div>
      </div>

      {/* Base Stats */}
      <div className={styles.section}>
        <div className={styles.sectionTitle}>
          {/* <span className={styles.sectionIcon}>⚠</span> */}
          基础属性
        </div>
        <div className={styles.statsGrid}>
          {STAT_LABELS.map(({ key, label }) => {
            const stat = pet.stats[key];
            return stat ? (
              <StatRow key={key} label={label} value={stat.value} bonus={stat.bonus} />
            ) : null;
          })}
        </div>
      </div>


      {/* Skills Table */}
      <div className={styles.section}>
        <div className={styles.skillTableHeader}>
          <span className={styles.skillColTitle}>技能</span>
          {/* <span className={styles.skillColTitle}>抗性</span> */}
        </div>
        <div className={styles.skillGrid}>
          {paired.map((pair, i) => (
            <div key={i} style={{ display: "contents" }}>
              {pair.skill ? (
                <SkillCard icon={pair.skill.icon} name={pair.skill.name} power={pair.skill.power} pp={pair.skill.pp} />
              ) : <div />}
              {pair.resistance ? (
                <SkillCard icon={pair.resistance.icon} name={pair.resistance.name} power={pair.resistance.power} pp={pair.resistance.pp} type="resistance" />
              ) : <div />}
            </div>
          ))}
        </div>
        {extraSkills.length > 0 && (
          <div className={styles.extraSkill}>
            {extraSkills.map((skill) => (
              <SkillCard key={skill.name} icon={skill.icon} name={skill.name} power={skill.power} pp={skill.pp} />
            ))}
          </div>
        )}
      </div>

      {/* Bottom Actions */}
      <div className={styles.bottomActions}>
        <button className={styles.followBtn}>跟 随</button>
        <button className={styles.followBtn}>入 库</button>
      </div>
    </div>
  );
}
