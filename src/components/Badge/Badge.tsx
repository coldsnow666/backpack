"use client";

import styles from "./Badge.module.css";

interface BadgeProps {
  label: string;
  color?: "purple" | "blue" | "cyan" | "orange" | "green" | "gray";
  size?: "small" | "medium";
}

export default function Badge({ label, color = "purple", size = "medium" }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[color]} ${styles[size]}`}>
      {label}
    </span>
  );
}
