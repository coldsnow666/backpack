"use client";

import Image from "next/image";
import styles from "./PetCard.module.css";

interface PetCardProps {
  id: number;
  name: string;
  level: number;
  avatarColor?: string;
  isActive?: boolean;
}

export default function PetCard({ id, name, level, avatarColor = "#c8a040", isActive = false }: PetCardProps) {
  return (
    <div className={`${styles.card} ${isActive ? styles.active : ""}`}>
      <div className={styles.avatar}>
        <Image
          src={`/static/pet/${id}.png`}
          alt={name}
          fill
          className={styles.avatarImg}
        />
      </div>
      <div className={styles.levelBadge}>Lv.{level}</div>
      <div className={styles.name}>{name}</div>
    </div>
  );
}
