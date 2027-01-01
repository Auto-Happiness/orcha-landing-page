"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Button, Space } from "antd";
import { ScrollReveal } from "./ScrollReveal";
import styles from "./landing.module.css";

export function HeroSection() {
  const [isNewYearsDay, setIsNewYearsDay] = useState(false);

  useEffect(() => {
    const now = new Date();
    setIsNewYearsDay(now.getMonth() === 0 && now.getDate() === 1);
  }, []);

  return (
    <section
      className={`${styles.heroSection} ${
        isNewYearsDay ? styles.heroSectionNewYear : ""
      }`}
    >
      <div className={styles.heroContent}>
        <ScrollReveal direction="up" delay={0}>
          <h1 className={styles.heroHeadline}>
            Engineering software built for scale
          </h1>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={120}>
          <p className={styles.heroSubheadline}>
            Orcha Solutions leverages the latest technology stacks to engineer
            high-performance software that powers and modernizes IT systems from
            high-scale enterprise platforms to advanced integrations built for the
            future.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={240}>
          <Space size={12} wrap style={{ justifyContent: "center" }}>
            <Link href="/contacts">
              <Button type="primary" size="large" className={styles.heroPrimaryBtn}>
                Start a Project →
              </Button>
            </Link>
            <Link href="/products/orcha-agent-os">
              <Button type="default" size="large" className={styles.heroSecondaryBtn}>
                View Our Work
              </Button>
            </Link>
          </Space>
        </ScrollReveal>
      </div>
    </section>
  );
}
