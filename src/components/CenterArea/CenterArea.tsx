"use client";

import Image from "next/image";
import type { Pet } from "@/data/types";
import styles from "./CenterArea.module.css";

interface CenterAreaProps {
  pet: Pet;
}

export default function CenterArea({ pet }: CenterAreaProps) {
  return (
    <div className={styles.center}>

      <div className={styles.petDisplay}>
        <div className={styles.petModel}>
          <div className={styles.petPlaceholder}>
            <Image
              src={`/static/detail-pet/${pet.id}.png`}
              alt={pet.name}
              fill
              className={styles.petImage}
            />
            <div className={styles.petGlow} />
          </div>
        </div>
      </div>

      {/* <div className={styles.bottomBar}>
        <div className={styles.hexSlots}>
          <div className={styles.hexSlot}>+</div>
          <div className={styles.hexSlot}>+</div>
          <div className={styles.hexSlot}>
            <span className={styles.lockIcon}>🔒</span>
          </div>
        </div>
      </div> */}
    </div>
  );
}
