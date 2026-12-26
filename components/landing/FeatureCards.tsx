"use client";

import React from "react";
import Link from "next/link";
import { Button, Col, Row } from "antd";
import {
  ApiOutlined,
  CheckOutlined,
  CloudServerOutlined,
  CodeOutlined,
  DashboardOutlined,
  RobotOutlined,
  SafetyCertificateOutlined,
  SyncOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { ScrollReveal } from "./ScrollReveal";
import styles from "./landing.module.css";

interface PillarItem {
  key: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  capabilities: string[];
  visual: "cube" | "layers" | "bridge";
  reversed?: boolean;
}

const PILLARS: PillarItem[] = [
  {
    key: "software-outsourcing",
    eyebrow: "Software Outsourcing",
    title: "Engineers already built for your world.",
    description:
      "Senior developers placed directly into your workflow — no hand-offs, no translation layers, just steady shipping.",
    ctaLabel: "Explore Engineering",
    ctaHref: "/products/software-development",
    capabilities: [
      "Custom Software Platforms",
      "Web & Mobile Applications",
      "Embedded Delivery Teams",
      "Architecture & Code Reviews",
      "Ongoing Support & Maintenance",
    ],
    visual: "cube",
  },
  {
    key: "system-modernization",
    eyebrow: "System Modernization",
    title: "Software that keeps up as you grow.",
    description:
      "We migrate aging platforms off fragile infrastructure without disrupting the teams that depend on them every day.",
    ctaLabel: "See Our Approach",
    ctaHref: "/products/solutions",
    capabilities: [
      "Legacy to Modern Migrations",
      "Cloud & Container Infrastructure",
      "Database Performance Tuning",
      "Security & Access Hardening",
      "Zero-Downtime Rollouts",
    ],
    visual: "layers",
    reversed: true,
  },
  {
    key: "enterprise-integrations",
    eyebrow: "Enterprise Integrations",
    title: "Every tool working as one system.",
    description:
      "Connect your ERP, CRM, internal APIs, and AI agents so data flows cleanly without spreadsheets in the middle.",
    ctaLabel: "Explore Solutions",
    ctaHref: "/products/orcha-agent-os",
    capabilities: [
      "ERP & CRM Connectors",
      "API Design & Gateways",
      "Automated Data Pipelines",
      "AI & Workflow Automation",
      "Operational Dashboards",
    ],
    visual: "bridge",
  },
];

function PillarGraphic({ type }: { type: PillarItem["visual"] }) {
  if (type === "cube") {
    return (
      <svg
        viewBox="0 0 280 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.pillarSvg}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cubeGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        {/* Isometric base plate */}
        <path
          d="M140 185L60 142L140 100L220 142L140 185Z"
          fill="#120B22"
          stroke="#4C3575"
          strokeWidth="1.5"
        />
        <path
          d="M60 142V156L140 198L220 156V142"
          stroke="#3B2860"
          strokeWidth="1.5"
          fill="#0B0616"
        />
        {/* Floating glass cube */}
        <path
          d="M140 34L200 66V128L140 160L80 128V66L140 34Z"
          fill="url(#cubeGlow)"
          stroke="#8B5CF6"
          strokeWidth="1.4"
        />
        <path
          d="M80 66L140 98L200 66M140 98V160"
          stroke="#C084FC"
          strokeWidth="1.1"
          strokeDasharray="4 4"
          opacity="0.7"
        />
        {/* Inner prism */}
        <path
          d="M140 58L164 96L140 132L116 96L140 58Z"
          fill="#05020A"
          stroke="#E9D5FF"
          strokeWidth="1.5"
        />
        <circle cx="140" cy="96" r="5" fill="#C084FC" />
      </svg>
    );
  }

  if (type === "layers") {
    return (
      <svg
        viewBox="0 0 280 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.pillarSvg}
        aria-hidden="true"
      >
        <path
          d="M140 176L56 138L140 100L224 138L140 176Z"
          fill="#0E091A"
          stroke="#3B2860"
          strokeWidth="1.5"
        />
        <path
          d="M140 146L56 108L140 70L224 108L140 146Z"
          fill="#170E2B"
          stroke="#6D28D9"
          strokeWidth="1.5"
        />
        <path
          d="M140 116L56 78L140 40L224 78L140 116Z"
          fill="#221340"
          stroke="#A855F7"
          strokeWidth="1.6"
        />
        {/* Center spine beam */}
        <line x1="140" y1="40" x2="140" y2="176" stroke="#E9D5FF" strokeWidth="1.2" strokeDasharray="3 4" opacity="0.65" />
        <circle cx="140" cy="78" r="6" fill="#E9D5FF" />
        <circle cx="140" cy="108" r="4" fill="#C084FC" />
        <circle cx="140" cy="138" r="3" fill="#7C3AED" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.pillarSvg}
      aria-hidden="true"
    >
      {/* Left node */}
      <rect x="34" y="84" width="56" height="56" rx="12" fill="#120B22" stroke="#6D28D9" strokeWidth="1.5" />
      <circle cx="62" cy="112" r="9" stroke="#C084FC" strokeWidth="1.5" />
      {/* Center hub */}
      <rect x="112" y="64" width="56" height="96" rx="14" fill="#1B1033" stroke="#A855F7" strokeWidth="1.8" />
      <circle cx="140" cy="94" r="6" fill="#E9D5FF" />
      <circle cx="140" cy="116" r="6" fill="#C084FC" />
      <circle cx="140" cy="138" r="6" fill="#7C3AED" />
      {/* Right node */}
      <rect x="190" y="84" width="56" height="56" rx="12" fill="#120B22" stroke="#6D28D9" strokeWidth="1.5" />
      <circle cx="218" cy="112" r="9" stroke="#C084FC" strokeWidth="1.5" />
      {/* Connecting lines */}
      <line x1="90" y1="112" x2="112" y2="112" stroke="#A855F7" strokeWidth="2" />
      <line x1="168" y1="112" x2="190" y2="112" stroke="#A855F7" strokeWidth="2" />
    </svg>
  );
}

export function FeatureCards() {
  return (
    <div id="services" className={styles.editorialRoot}>
      {/* Band 1: Statement Intro */}
      <section className={styles.statementSection}>
        <div className={styles.statementInner}>
          <Row gutter={[48, 32]} align="middle">
            <Col xs={24} md={10}>
              <ScrollReveal direction="left">
                <div className={styles.stripeArtCard} aria-hidden="true">
                  <div className={styles.stripeBand} style={{ width: "86%", background: "#5B21B6" }} />
                  <div className={styles.stripeBand} style={{ width: "94%", background: "#7C3AED" }} />
                  <div className={styles.stripeBand} style={{ width: "78%", background: "#9333EA" }} />
                  <div className={styles.stripeBand} style={{ width: "90%", background: "#A855F7" }} />
                  <div className={styles.stripeNode}>
                    <span className={styles.stripeDot} style={{ background: "#E9D5FF" }} />
                    <span className={styles.stripeDot} style={{ background: "#C084FC" }} />
                    <span className={styles.stripeDot} style={{ background: "#7C3AED" }} />
                  </div>
                </div>
              </ScrollReveal>
            </Col>
            <Col xs={24} md={14}>
              <ScrollReveal direction="right" delay={120}>
                <span className={styles.editorialEyebrow}>The Model</span>
                <h2 className={styles.statementHeading}>
                  Most teams do one thing well.
                  <br />
                  Scale needs all three.
                </h2>
                <p className={styles.statementCopy}>
                  Custom engineering builds what your business needs next. Modernization keeps
                  existing systems dependable. Integrations tie everything together. Orcha Solutions
                  Inc. runs all three under one roof — one partner accountable for the outcome.
                </p>
                <Link href="/about">
                  <Button
                    type="primary"
                    size="large"
                    className={styles.editorialPrimaryBtn}
                  >
                    See How We Work
                  </Button>
                </Link>
              </ScrollReveal>
            </Col>
          </Row>
        </div>
      </section>

      {/* Band 2: Alternating Capability Pillars */}
      <section className={styles.pillarsSection}>
        <div className={styles.pillarsInner}>
          <ScrollReveal direction="up">
            <div className={styles.pillarsIntro}>
              <span className={styles.editorialEyebrow}>What We Do</span>
              <h2 className={styles.pillarsHeading}>From architecture to delivery.</h2>
              <p className={styles.pillarsSub}>
                Three focused practices built to help organizations ship faster, reduce operational
                risk, and stay maintainable long after launch.
              </p>
            </div>
          </ScrollReveal>

          <div className={styles.pillarStack}>
            {PILLARS.map((pillar, idx) => (
              <ScrollReveal
                key={pillar.key}
                direction={idx % 2 === 0 ? "left" : "right"}
                delay={80}
              >
                <div className={styles.pillarCard}>
                  <Row
                    gutter={[40, 32]}
                    align="middle"
                    style={{ flexDirection: pillar.reversed ? "row-reverse" : "row" }}
                  >
                    <Col xs={24} md={12}>
                      <span className={styles.editorialEyebrow}>{pillar.eyebrow}</span>
                      <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                      <p className={styles.pillarDesc}>{pillar.description}</p>
                      <Link href={pillar.ctaHref}>
                        <Button
                          type="primary"
                          size="large"
                          className={styles.editorialPrimaryBtn}
                        >
                          {pillar.ctaLabel}
                        </Button>
                      </Link>

                      <ul className={styles.capabilityList}>
                        {pillar.capabilities.map((cap) => (
                          <li key={cap} className={styles.capabilityItem}>
                            <CheckOutlined className={styles.capabilityCheck} />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </Col>

                    <Col xs={24} md={12}>
                      <div className={styles.pillarVisualBox}>
                        <PillarGraphic type={pillar.visual} />
                      </div>
                    </Col>
                  </Row>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3: Accountability Bento Grid */}
      <section className={styles.bentoSection}>
        <div className={styles.bentoInner}>
          <ScrollReveal direction="up">
            <div className={styles.bentoHeader}>
              <span className={styles.editorialEyebrow}>Why Orcha</span>
              <h2 className={styles.bentoHeading}>
                The difference isn&apos;t what we do.
                <br />
                It&apos;s that we own the result.
              </h2>
            </div>
          </ScrollReveal>

          <Row gutter={[20, 20]}>
            <Col xs={24} md={14}>
              <ScrollReveal direction="left" delay={60}>
                <div className={`${styles.bentoCard} ${styles.bentoCardWide}`}>
                  <div className={styles.bentoCardTop}>
                    <h3 className={styles.bentoTitle}>Accountable for the whole</h3>
                    <SafetyCertificateOutlined className={styles.bentoIcon} />
                  </div>
                  <p className={styles.bentoDesc}>
                    Design, engineering, cloud infrastructure, and maintenance handled by one cohesive
                    team — no finger-pointing between separate vendors.
                  </p>
                  <div className={styles.bentoRibbon} aria-hidden="true">
                    <span style={{ background: "#5B21B6" }} />
                    <span style={{ background: "#7C3AED" }} />
                    <span style={{ background: "#9333EA" }} />
                    <span style={{ background: "#C084FC" }} />
                  </div>
                </div>
              </ScrollReveal>
            </Col>

            <Col xs={24} md={10}>
              <ScrollReveal direction="right" delay={140}>
                <div className={styles.bentoCard}>
                  <div className={styles.bentoCardTop}>
                    <h3 className={styles.bentoTitle}>Embedded in your team</h3>
                    <TeamOutlined className={styles.bentoIcon} />
                  </div>
                  <p className={styles.bentoDesc}>
                    The engineers we place work inside your tools, standups, and standards — every
                    single week.
                  </p>
                </div>
              </ScrollReveal>
            </Col>

            <Col xs={24} md={10}>
              <ScrollReveal direction="left" delay={200}>
                <div className={styles.bentoCard}>
                  <div className={styles.bentoCardTop}>
                    <h3 className={styles.bentoTitle}>Answerable for results</h3>
                    <DashboardOutlined className={styles.bentoIcon} />
                  </div>
                  <p className={styles.bentoDesc}>
                    We measure reliability, uptime, and features shipped — not hours billed.
                  </p>
                </div>
              </ScrollReveal>
            </Col>

            <Col xs={24} md={14}>
              <ScrollReveal direction="right" delay={260}>
                <div className={styles.bentoCard}>
                  <div className={styles.bentoCardTop}>
                    <h3 className={styles.bentoTitle}>AI at the core</h3>
                    <RobotOutlined className={styles.bentoIcon} />
                  </div>
                  <p className={styles.bentoDesc}>
                    Practical automation and semantic data agents built directly into the systems we
                    deliver, saving your team hours of manual work.
                  </p>
                </div>
              </ScrollReveal>
            </Col>
          </Row>
        </div>
      </section>
    </div>
  );
}
