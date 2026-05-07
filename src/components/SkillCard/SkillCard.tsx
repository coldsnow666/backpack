"use client";

import styles from "./SkillCard.module.css";

interface SkillCardProps {
  icon?: string;
  name: string;
  power: number;
  pp: string;
  type?: "skill" | "resistance";
}

export default function SkillCard({ icon = "⚡", name, power, pp, type = "skill" }: SkillCardProps) {
  return (
    <div className={`${styles.card} ${styles[type]}`}>
      <div className={styles.header}>
        <img src="/static/normal.png" alt="type" className={styles.icon} />
        <span className={styles.name}>{name}</span>
      </div>
      <div className={styles.stats}>
        <span className={styles.power}>威力 {power}</span>
        <span className={styles.pp}>PP {pp}</span>
      </div>
    </div>
  );
}
