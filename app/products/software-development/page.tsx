"use client";

import React from "react";
import Link from "next/link";
import { Button, Col, Row, Space } from "antd";
import {
  ClockCircleOutlined,
  CodeOutlined,
  LayoutOutlined,
  PlayCircleOutlined,
} from "@ant-design/icons";
import golangIcon from "@/assets/golang.png";
import pythonIcon from "@/assets/python.png";
import jsIcon from "@/assets/js.png";
import tsIcon from "@/assets/ts.png";
import reactIcon from "@/assets/react.png";
import nextjsIcon from "@/assets/nextjs.png";
import mssqlIcon from "@/assets/mssql.png";
import postgresIcon from "@/assets/postgres.png";
import awsIcon from "@/assets/aws.png";
import azureIcon from "@/assets/azure.png";
import mongoIcon from "@/assets/mongo.png";
import redisIcon from "@/assets/redis.png";
import dockerIcon from "@/assets/docker.png";
import k8sIcon from "@/assets/k8.png";
import scyllaIcon from "@/assets/scylla.png";
import kafkaIcon from "@/assets/kafka.svg";
import rabbitmqIcon from "@/assets/rabbitmq.png";

const TOOLS = [
  { name: "Golang", icon: golangIcon },
  { name: "Python", icon: pythonIcon },
  { name: "JavaScript", icon: jsIcon },
  { name: "TypeScript", icon: tsIcon },
  { name: "React", icon: reactIcon },
  { name: "Next.js", icon: nextjsIcon },
  { name: "MSSQL", icon: mssqlIcon },
  { name: "PostgreSQL", icon: postgresIcon },
  { name: "AWS", icon: awsIcon },
  { name: "Azure", icon: azureIcon },
  { name: "MongoDB", icon: mongoIcon },
  { name: "Redis", icon: redisIcon },
  { name: "Docker", icon: dockerIcon },
  { name: "Kubernetes", icon: k8sIcon },
  { name: "ScyllaDB", icon: scyllaIcon },
  { name: "Kafka", icon: kafkaIcon },
  { name: "RabbitMQ", icon: rabbitmqIcon },
];

const STEPS = [
  {
    step: "01",
    title: "Plan & Discover",
    desc: "We begin with deep research to fully understand your goals, architecture, and constraints.",
    icon: <ClockCircleOutlined style={{ color: "#9333EA", fontSize: 22 }} />,
  },
  {
    step: "02",
    title: "Design & Architect",
    desc: "We craft a solid blueprint for your solution with a focus on scalability, resilience, and UX.",
    icon: <LayoutOutlined style={{ color: "#9333EA", fontSize: 22 }} />,
  },
  {
    step: "03",
    title: "Develop & Integrate",
    desc: "We build robust, high-performance applications with seamless enterprise integrations.",
    icon: <CodeOutlined style={{ color: "#9333EA", fontSize: 22 }} />,
  },
  {
    step: "04",
    title: "Test & Launch",
    desc: "We rigorously test and deploy your solution for optimal reliability and performance.",
    icon: <PlayCircleOutlined style={{ color: "#9333EA", fontSize: 22 }} />,
  },
];

export default function SoftwareDevelopmentPage() {
  return (
    <main style={{ backgroundColor: "#05020A", color: "#F5F3FF", overflowX: "hidden" }}>
      {/* Hero */}
      <section
        style={{
          position: "relative",
          padding: "108px 24px 88px",
          textAlign: "center",
          background: "linear-gradient(180deg, #000000 0%, #05020A 55%, #07030F 100%)",
          borderBottom: "1px solid rgba(46, 31, 77, 0.35)",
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
        <div style={{ position: "relative", zIndex: 1, maxWidth: 860, margin: "0 auto" }}>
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
            Custom Software Development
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
            We design and build modern, scalable, and secure applications tailored to your business
            goals. From concept to deployment, we deliver solutions that perform, engage, and grow
            with your needs.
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
                Start Your Project →
              </Button>
            </Link>
            <Link href="/products/solutions">
              <Button
                size="large"
                style={{
                  backgroundColor: "#0F0A1A",
                  borderColor: "#3B2D5C",
                  color: "#FFFFFF",
                }}
              >
                Explore Solutions
              </Button>
            </Link>
          </Space>
        </div>
      </section>

      {/* How We Work */}
      <section style={{ backgroundColor: "#0C0817", padding: "88px 24px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p
              style={{
                margin: "0 0 12px",
                fontSize: 11.5,
                fontWeight: 500,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#6E6585",
              }}
            >
              DELIVERY PROCESS
            </p>
            <h2
              style={{
                margin: "0 0 12px",
                fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)",
                fontWeight: 700,
                color: "#FFFFFF",
              }}
            >
              How We Work
            </h2>
            <p style={{ margin: "0 auto", maxWidth: 540, fontSize: 15, color: "#A199B8" }}>
              A proven process that turns your vision into production software — on time and on
              budget.
            </p>
          </div>

          <Row gutter={[24, 24]}>
            {STEPS.map((step) => (
              <Col key={step.title} xs={24} sm={12} md={6}>
                <div
                  className="transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED]"
                  style={{
                    height: "100%",
                    background: "#0E0918",
                    border: "1px solid #2E1F4D",
                    borderRadius: 10,
                    padding: 24,
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 18,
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
                      }}
                    >
                      {step.icon}
                    </div>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#6E6585",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {step.step}
                    </span>
                  </div>
                  <h3 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 700, color: "#F5F3FF" }}>
                    {step.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "#A199B8" }}>
                    {step.desc}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Toolchain */}
      <section
        style={{
          backgroundColor: "#05020A",
          padding: "88px 24px",
          borderTop: "1px solid rgba(46, 31, 77, 0.35)",
          borderBottom: "1px solid rgba(46, 31, 77, 0.35)",
        }}
      >
        <div style={{ maxWidth: 1120, margin: "0 auto", textAlign: "center" }}>
          <p
            style={{
              margin: "0 0 12px",
              fontSize: 11.5,
              fontWeight: 500,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#6E6585",
            }}
          >
            MODERN STACK
          </p>
          <h2
            style={{
              margin: "0 0 12px",
              fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)",
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            ToolChain
          </h2>
          <p style={{ margin: "0 auto 44px", maxWidth: 520, fontSize: 15, color: "#A199B8" }}>
            We handpick the most reliable and battle-tested technologies to accelerate your
            delivery.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(108px, 1fr))",
              gap: 16,
            }}
          >
            {TOOLS.map(({ name, icon }) => (
              <div
                key={name}
                title={name}
                className="transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED]"
                style={{
                  background: "#0E0918",
                  border: "1px solid #2E1F4D",
                  borderRadius: 10,
                  padding: "18px 12px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <img
                  src={icon.src}
                  alt={name}
                  style={{ width: 32, height: 32, objectFit: "contain" }}
                />
                <span style={{ fontSize: 12, color: "#A199B8", fontWeight: 500 }}>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ backgroundColor: "#0C0817", padding: "88px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <h2
            style={{
              margin: "0 0 14px",
              fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)",
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            Let&apos;s Build Something Exceptional Together
          </h2>
          <p style={{ margin: "0 0 28px", fontSize: 15.5, lineHeight: 1.65, color: "#A199B8" }}>
            Partner with Orcha Solutions Inc. to create high-performance, secure, and scalable
            software solutions.
          </p>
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
              Start Your Project Today →
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
