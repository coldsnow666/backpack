"use client";

import { useState, useCallback } from "react";
import LeftSidebar from "@/components/LeftSidebar";
import CenterArea from "@/components/CenterArea";
import RightPanel from "@/components/RightPanel";
import RightNavTabs from "@/components/RightNavTabs";
import PerspectiveGrid from "@/components/PerspectiveGrid";
import Starfield from "@/components/Starfield";
import petsData from "@/data/pets.json";
import type { Pet } from "@/data/types";
import styles from "./page.module.css";

const TOTAL_SLOTS = 12;

// Array.fromAsync
const initialSlots: (Pet | null)[] = Array.from({ length: TOTAL_SLOTS }, (_, i) =>
  i < (petsData as Pet[]).length ? (petsData as Pet[])[i] : null
);



// const isSinglePet = (petsData as Pet[]).length === 1;

export default function Home() {
  const [visible, setVisible] = useState(false);
  const [selectedSlotIndex, setSelectedSlotIndex] = useState(0);
  const [slots, setSlots] = useState<(Pet | null)[]>(initialSlots);
  const selectedPet = slots[selectedSlotIndex];

  const handleOpen = useCallback(() => {
    setVisible(true);
  }, []);

  const handleClose = useCallback(() => {
    setVisible(false);
  }, []);

  return (
    <div className={styles.page}>
      <button
        className={`${styles.openBtn} ${visible ? styles.openBtnVisible : ""}`}
        onClick={handleOpen}
      >
        打开背包
      </button>

      <div className={`${styles.backpack} ${visible ? styles.backpackVisible : ""}`}>
        <PerspectiveGrid />
        <div className={styles.bgOverlay} />
        <Starfield />
        <div className={styles.layout}>
          <div className={`${styles.slideLeft} ${visible ? styles.slideLeftIn : ""}`}>
            <LeftSidebar
              slots={slots}
              selectedIndex={selectedSlotIndex}
              onSelectPet={setSelectedSlotIndex}
              onSwapSlots={(from, to) => {
                setSlots(prev => {
                  const next = [...prev];
                  [next[from], next[to]] = [next[to], next[from]];
                  if (selectedSlotIndex === from) setSelectedSlotIndex(to);
                  else if (selectedSlotIndex === to) setSelectedSlotIndex(from);
                  return next;
                });
              }}
              onClose={handleClose}
            />
          </div>
          <div className={`${styles.slideUp} ${visible ? styles.slideUpIn : ""}`}>
            <CenterArea pet={selectedPet!} />
          </div>
          <div className={`${styles.slideRight} ${visible ? styles.slideRightIn : ""}`}>
            <RightPanel pet={selectedPet!} />
          </div>
          <div className={`${styles.slideRightTab} ${visible ? styles.slideRightIn : ""}`}>
            <RightNavTabs />
          </div>
        </div>
      </div>
    </div>
  );
}
