"use client";

import { useState } from "react";
import styles from "./RightNavTabs.module.css";

const tabs = [
  { id: "info", label: "信息", icon: "📋" },
  { id: "train", label: "培养", icon: "🔬" },
  { id: "skill", label: "技能", icon: "⚡" },
  { id: "seal", label: "刻印", icon: "⚙" },
  // { id: "resist", label: "抗性", icon: "🛡" },
  { id: "skin", label: "皮肤", icon: "🎭" },
];

export default function RightNavTabs() {
  const [activeTab, setActiveTab] = useState("info");

  return (
    <div className={styles.tabs}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`${styles.tab} ${activeTab === tab.id ? styles.active : ""}`}
          onClick={() => setActiveTab(tab.id)}
        >
          {/* <span className={styles.icon}>{tab.icon}</span> */}
          <span className={styles.label}>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}
