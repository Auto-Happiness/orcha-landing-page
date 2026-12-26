"use client";

import React from "react";
import styles from "./landing.module.css";

export interface TrustLogoItem {
  id: string;
  name: string;
  icon: React.ReactNode;
}

export const TRUST_LOGOS: TrustLogoItem[] = [
  {
    id: "aether",
    name: "Aether",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3L4 19h16L12 3z" />
        <path d="M8.5 13.5h7" />
      </svg>
    ),
  },
  {
    id: "quantum",
    name: "Quantum",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="7" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "vertex",
    name: "Vertex",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
        <polyline points="3 7 12 12 21 7" />
        <line x1="12" y1="22" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    id: "hyperion",
    name: "Hyperion",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 4v16" />
        <path d="M18 4v16" />
        <path d="M6 12h12" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    ),
  },
  {
    id: "chronos",
    name: "Chronos",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <polyline points="12 7 12 12 15.5 14" />
      </svg>
    ),
  },
];

export function TrustStrip() {
  return (
    <section className={styles.trustStrip} aria-label="Trusted enterprises">
      <div className={styles.trustInner}>
        <p className={styles.trustEyebrow}>
          TRUSTED BY ENGINEERING TEAMS AT WORLD-CLASS ENTERPRISES
        </p>

        <div className={styles.trustLogoRow}>
          {TRUST_LOGOS.map((item) => (
            <div key={item.id} className={styles.trustLogoItem}>
              {item.icon}
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
