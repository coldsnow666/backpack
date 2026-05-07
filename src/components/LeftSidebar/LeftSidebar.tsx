"use client";

import React, { useState, useCallback, useRef } from "react";
import PetCard from "../PetCard";
import type { Pet } from "@/data/types";
import styles from "./LeftSidebar.module.css";

interface LeftSidebarProps {
  slots: (Pet | null)[];
  selectedIndex: number;
  onSelectPet: (index: number) => void;
  onSwapSlots: (from: number, to: number) => void;
  onClose?: () => void;
}

const BATTLE_SLOTS = 6;

export default function LeftSidebar({ slots, selectedIndex, onSelectPet, onSwapSlots, onClose }: LeftSidebarProps) {
  const battleSlots = slots.slice(0, BATTLE_SLOTS);
  const standbySlots = slots.slice(BATTLE_SLOTS);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const dragSourceRef = useRef<number | null>(null);


  // 
  const handleDragStart = useCallback((e: React.DragEvent, slotIndex: number) => {
    dragSourceRef.current = slotIndex;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(slotIndex));
    (e.currentTarget as HTMLElement).style.opacity = "0.4";
    // (e.currentTarget as HTMLElement).style.opacity
  }, []);

  const handleDragEnd = useCallback((e: React.DragEvent) => {
    (e.currentTarget as HTMLElement).style.opacity = "1";
    dragSourceRef.current = null;
    setDragOverIndex(null);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, slotIndex: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";

    // e.dataTransfer.setData('text', 'test');
    setDragOverIndex(slotIndex);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOverIndex(null);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, toIndex: number) => {
    e.preventDefault();
    setDragOverIndex(null);
    const fromIndex = dragSourceRef.current;
    if (fromIndex !== null && fromIndex !== toIndex) {
      onSwapSlots(fromIndex, toIndex);
    }
    dragSourceRef.current = null;
  }, [onSwapSlots]);


  const renderSlot = (pet: Pet | null, globalIndex: number) => {
    const isDragOver = dragOverIndex === globalIndex;

    return (
      <div
        key={globalIndex}
        className={`${styles.slotCell} ${isDragOver ? styles.slotCellDragOver : ""}`}
        draggable={!!pet}
        onClick={() => pet && onSelectPet(globalIndex)}
        onDragStart={(e) => pet && handleDragStart(e, globalIndex )}
        onDragEnd={handleDragEnd}
        onDragOver={(e) => handleDragOver(e, globalIndex)}
        onDragLeave={handleDragLeave}
        onDrop={(e) => handleDrop(e, globalIndex)}
      >
        {pet ? (
          <PetCard
            id={pet.id}
            name={pet.name}
            level={pet.level}
            avatarColor={pet.avatarColor}
            isActive={globalIndex === selectedIndex}
          />
        ) : (
          <div className={styles.emptySlot}>
            <div className={styles.emptyIcon}>+</div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={styles.sidebar}>
      <div className={styles.topBar}>
        <button className={styles.backBtn} onClick={onClose}>◁</button>
      </div>

      <div className={styles.gridArea}>
        {/* 出战精灵 group */}
        <div className={styles.slotGroup}>
          <div className={styles.sideLabel}>
            <span>出</span><span>战</span><span>精</span><span>灵</span>
          </div>
          <div className={styles.slotGrid}>
            {battleSlots.map((pet, i) => renderSlot(pet, i))}
          </div>
        </div>

        {/* 待命精灵 group */}
        <div className={styles.slotGroup}>
          <div className={styles.sideLabel}>
            <span>待</span><span>命</span><span>精</span><span>灵</span>
          </div>
          <div className={styles.slotGrid}>
            {standbySlots.map((pet, i) => renderSlot(pet, BATTLE_SLOTS + i))}
          </div>
        </div>
      </div>

      <div className={styles.bottomActions}>
        <button className={styles.actionBtn}>
          <span className={styles.actionIcon}>🎒</span>
          精灵仓库
        </button>
        <button className={styles.actionBtn}>
          <span className={styles.actionIcon}>✚</span>
          全体恢复
        </button>
      </div>
    </div>
  );
}
