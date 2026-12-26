"use client";

import React from "react";
import Link from "next/link";
import { Button, Col, Row, Space } from "antd";
import {
  ApiOutlined,
  CloudServerOutlined,
  CodeOutlined,
  DatabaseOutlined,
  RobotOutlined,
  SyncOutlined,
} from "@ant-design/icons";

const SOLUTIONS = [
  {
    icon: <CodeOutlined style={{ color: "#9333EA", fontSize: 24 }} />,
    title: "Software Outsourcing",
    description:
      "Dedicated engineering squads embedded with your product team to design, ship, and maintain enterprise applications.",
    href: "/products/software-development",
  },
  {
    icon: <SyncOutlined style={{ color: "#9333EA", fontSize: 24 }} />,
    title: "System Modernization",
    description:
      "Refactor legacy monoliths and on-premise tools into resilient, cloud-native microservices without disrupting operations.",
    href: "/contacts",
  },
  {
    icon: <ApiOutlined style={{ color: "#9333EA", fontSize: 24 }} />,
    title: "Enterprise Integrations",
    description:
      "Unify ERP, CRM, billing, and internal APIs with secure orchestration and observable event-driven data pipelines.",
    href: "/contacts",
  },
  {
    icon: <RobotOutlined style={{ color: "#9333EA", fontSize: 24 }} />,
    title: "Orcha Agent OS",
    description:
      "Our semantic operating system for multi-tenant AI agents — connect enterprise databases, govern access, and automate queries.",
    href: "/products/orcha-agent-os",
  },
  {
    icon: <DatabaseOutlined style={{ color: "#9333EA", fontSize: 24 }} />,
    title: "Data & Analytics Platforms",
    description:
      "Build federated warehouses, semantic layers, and executive dashboards tailored for high-scale decision making.",
    href: "/docs/intro",
  },
  {
    icon: <CloudServerOutlined style={{ color: "#9333EA", fontSize: 24 }} />,
    title: "Cloud Infrastructure & DevOps",
    description:
      "Automate CI/CD, container orchestration, and observability across AWS, Azure, and self-hosted environments.",
    href: "/contacts",
  },
];

export default function SolutionsPage() {
  return (
    <main style={{ backgroundColor: "#05020A", color: "#F5F3FF", overflowX: "hidden" }}>
      <section
        style={{
          position: "relative",
          padding: "108px 24px 72px",
          textAlign: "center",
          background: "linear-gradient(180deg, #000000 0%, #05020A 60%, #0C0817 100%)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-120px",
            left: "50%",
            transform: "translateX(-50%)",
            width: 680,
            height: 360,
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(124, 58, 237, 0.16) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 820, margin: "0 auto" }}>
          <h1
            style={{
              margin: "0 0 20px",
              fontSize: "clamp(2.25rem, 4.8vw, 3.5rem)",
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.025em",
              color: "#FFFFFF",
            }}
          >
            Enterprise Solutions
          </h1>
          <p
            style={{
              margin: "0 auto 32px",
              maxWidth: 660,
              fontSize: 16,
              lineHeight: 1.65,
              color: "#A199B8",
            }}
          >
            From dedicated engineering teams to AI agent infrastructure, Orcha Solutions Inc.
            delivers technology foundations built for long-term scale.
          </p>
          <Space size={12} wrap style={{ justifyContent: "center" }}>
            <Link href="/contacts">
              <Button
                type="primary"
                size="large"
                style={{
                  backgroundColor: "#7C3AED",
                  borderColor: "#7C3AED",
                  boxShadow: "0 6px 28px rgba(124, 58, 237, 0.35)",
                }}
              >
                Start a Project →
              </Button>
            </Link>
            <Link href="/docs/intro">
              <Button
                size="large"
                style={{
                  backgroundColor: "#0F0A1A",
                  borderColor: "#3B2D5C",
                  color: "#FFFFFF",
                }}
              >
                Read Documentation
              </Button>
            </Link>
          </Space>
        </div>
      </section>

      <section style={{ backgroundColor: "#0C0817", padding: "32px 24px 96px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <Row gutter={[24, 24]}>
            {SOLUTIONS.map((item) => (
              <Col key={item.title} xs={24} sm={12} md={8}>
                <Link href={item.href} style={{ textDecoration: "none", display: "block", height: "100%" }}>
                  <div
                    className="transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED]"
                    style={{
                      height: "100%",
                      background: "#0E0918",
                      border: "1px solid #2E1F4D",
                      borderRadius: 10,
                      padding: 28,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 44,
                        height: 44,
                        borderRadius: 8,
                        background: "rgba(147, 51, 234, 0.12)",
                        border: "1px solid rgba(147, 51, 234, 0.25)",
                        marginBottom: 20,
                      }}
                    >
                      {item.icon}
                    </div>
                    <h2 style={{ margin: "0 0 10px", fontSize: 18, fontWeight: 700, color: "#F5F3FF" }}>
                      {item.title}
                    </h2>
                    <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: "#A199B8" }}>
                      {item.description}
                    </p>
                  </div>
                </Link>
              </Col>
            ))}
          </Row>
        </div>
      </section>
    </main>
  );
}
