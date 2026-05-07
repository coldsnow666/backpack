"use client";

import styles from "./StatRow.module.css";

interface StatRowProps {
  label: string;
  value: number;
  bonus?: number;
  bonusColor?: string;
}

export default function StatRow({ label, value, bonus, bonusColor = "#40c8ff" }: StatRowProps) {
  return (
    <span className={styles.stat}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
      {bonus !== undefined && (
        <span className={styles.bonus} style={{ color: bonusColor }}>
          ◆{bonus}
        </span>
      )}
    </span>
  );
}
