"use client";

import React from "react";
import Link from "next/link";
import { Button, Col, Row, Space } from "antd";
import {
  AimOutlined,
  GlobalOutlined,
  LockOutlined,
  RobotOutlined,
  RocketOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";

const WHY_ITEMS = [
  {
    icon: <ThunderboltOutlined style={{ color: "#9333EA", fontSize: 22 }} />,
    title: "Fast & Reliable Delivery",
    desc: "Accelerated development cycles to launch your solutions on time and on budget — without cutting corners.",
  },
  {
    icon: <AimOutlined style={{ color: "#9333EA", fontSize: 22 }} />,
    title: "Client-Centric Approach",
    desc: "We tailor every solution to your unique business goals, ensuring maximum impact and long-term value.",
  },
  {
    icon: <RocketOutlined style={{ color: "#9333EA", fontSize: 22 }} />,
    title: "Future-Ready Design",
    desc: "Architectures built to scale, evolve, and withstand the test of time as your business grows.",
  },
  {
    icon: <LockOutlined style={{ color: "#9333EA", fontSize: 22 }} />,
    title: "Security-First Mindset",
    desc: "Enterprise-grade security baked in from day one — not patched on at the end.",
  },
  {
    icon: <RobotOutlined style={{ color: "#9333EA", fontSize: 22 }} />,
    title: "AI-Powered Innovation",
    desc: "We bring the latest in LLMs, automation, and intelligent agents to give you a competitive edge.",
  },
  {
    icon: <GlobalOutlined style={{ color: "#9333EA", fontSize: 22 }} />,
    title: "End-to-End Ownership",
    desc: "From product discovery to post-launch support — one partner for your entire technology journey.",
  },
];

export default function AboutPage() {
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
            Building the Future of Business Technology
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
            Founded in 2023, Orcha Solutions Inc. bridges the gap between complex IT systems and
            human-centric software — leveraging AI, automation, and deep engineering expertise
            to create systems that adapt, learn, and grow with your business.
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
                Start a Conversation →
              </Button>
            </Link>
            <Link href="/products/orcha-agent-os">
              <Button
                size="large"
                style={{
                  backgroundColor: "#0F0A1A",
                  borderColor: "#3B2D5C",
                  color: "#FFFFFF",
                }}
              >
                View Our Work
              </Button>
            </Link>
          </Space>
        </div>
      </section>

      {/* Story / Mission */}
      <section style={{ backgroundColor: "#0C0817", padding: "88px 24px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <Row gutter={[48, 48]} align="middle">
            <Col xs={24} md={12}>
              <div style={{ position: "relative" }}>
                <img
                  src="/assets/orcha-web.png"
                  alt="Orcha Solutions Inc."
                  width={1500}
                  height={1000}
                  style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: 10,
                    border: "1px solid #2E1F4D",
                    display: "block",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    bottom: 16,
                    right: 16,
                    background: "#7C3AED",
                    color: "#FFFFFF",
                    fontSize: 12,
                    fontWeight: 600,
                    padding: "6px 14px",
                    borderRadius: 6,
                    boxShadow: "0 8px 24px rgba(124, 58, 237, 0.45)",
                  }}
                >
                  Est. 2023
                </span>
              </div>
            </Col>

            <Col xs={24} md={12}>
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
                WHO WE ARE
              </p>
              <h2
                style={{
                  margin: "0 0 18px",
                  fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)",
                  fontWeight: 700,
                  lineHeight: 1.2,
                  color: "#FFFFFF",
                }}
              >
                Empowering Businesses Through Intelligent Technology
              </h2>
              <p style={{ margin: "0 0 14px", fontSize: 15, lineHeight: 1.7, color: "#A199B8" }}>
                At Orcha Solutions Inc., we specialize in designing and implementing custom software
                and IT systems tailored to streamline business workflows, boost efficiency, and
                foster innovation across enterprises of every size.
              </p>
              <p style={{ margin: "0 0 28px", fontSize: 15, lineHeight: 1.7, color: "#A199B8" }}>
                We blend deep technical expertise with a genuine understanding of business
                challenges — so you get software that solves real problems, not just impressive
                demos.
              </p>

              <Row gutter={[16, 16]}>
                <Col xs={24} sm={12}>
                  <div
                    style={{
                      height: "100%",
                      background: "#0E0918",
                      border: "1px solid #2E1F4D",
                      borderRadius: 10,
                      padding: 20,
                    }}
                  >
                    <h3 style={{ margin: "0 0 8px", fontSize: 15, fontWeight: 700, color: "#F5F3FF" }}>
                      Our Mission
                    </h3>
                    <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: "#A199B8" }}>
                      To empower businesses through high-performance software and intelligent
                      systems that drive growth, innovation, and operational excellence.
                    </p>
                  </div>
                </Col>
                <Col xs={24} sm={12}>
                  <div
                    style={{
                      height: "100%",
                      background: "#0E0918",
                      border: "1px solid #2E1F4D",
                      borderRadius: 10,
                      padding: 20,
                    }}
                  >
                    <h3 style={{ margin: "0 0 8px", fontSize: 15, fontWeight: 700, color: "#F5F3FF" }}>
                      Our Vision
                    </h3>
                    <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: "#A199B8" }}>
                      A world where seamless, scalable, and adaptive software ecosystems enable any
                      organization to thrive in an AI-driven economy.
                    </p>
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </div>
      </section>

      {/* Why Orcha */}
      <section
        style={{
          backgroundColor: "#05020A",
          padding: "88px 24px",
          borderTop: "1px solid rgba(46, 31, 77, 0.35)",
          borderBottom: "1px solid rgba(46, 31, 77, 0.35)",
        }}
      >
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
              WHY US
            </p>
            <h2
              style={{
                margin: "0 0 12px",
                fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)",
                fontWeight: 700,
                color: "#FFFFFF",
              }}
            >
              Why Orcha Solutions Inc.?
            </h2>
            <p style={{ margin: "0 auto", maxWidth: 520, fontSize: 15, color: "#A199B8" }}>
              We&apos;re not just a vendor — we&apos;re a long-term technology partner invested in
              your success.
            </p>
          </div>

          <Row gutter={[24, 24]}>
            {WHY_ITEMS.map((item) => (
              <Col key={item.title} xs={24} sm={12} md={8}>
                <div
                  className="transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED]"
                  style={{
                    height: "100%",
                    background: "#0E0918",
                    border: "1px solid #2E1F4D",
                    borderRadius: 10,
                    padding: 28,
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
                      marginBottom: 18,
                    }}
                  >
                    {item.icon}
                  </div>
                  <h3 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 700, color: "#F5F3FF" }}>
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "#A199B8" }}>
                    {item.desc}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Team Visual */}
      <section style={{ backgroundColor: "#0C0817", padding: "88px 24px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <Row gutter={[48, 48]} align="middle">
            <Col xs={24} md={12}>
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
                THE TEAM
              </p>
              <h2
                style={{
                  margin: "0 0 18px",
                  fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)",
                  fontWeight: 700,
                  lineHeight: 1.2,
                  color: "#FFFFFF",
                }}
              >
                People Who Actually Care About Your Outcome
              </h2>
              <p style={{ margin: "0 0 14px", fontSize: 15, lineHeight: 1.7, color: "#A199B8" }}>
                Our team is made up of engineers, architects, and product thinkers with experience
                across fintech, enterprise, and SaaS. We work lean, move fast, and communicate
                honestly — no fluff, no overselling.
              </p>
              <p style={{ margin: "0 0 28px", fontSize: 15, lineHeight: 1.7, color: "#A199B8" }}>
                When you work with Orcha Solutions Inc., you get direct access to the people
                building your product — not an account manager in the middle.
              </p>
              <Link href="/contacts">
                <Button
                  size="large"
                  style={{
                    backgroundColor: "#0F0A1A",
                    borderColor: "#3B2D5C",
                    color: "#FFFFFF",
                  }}
                >
                  Meet the Team →
                </Button>
              </Link>
            </Col>

            <Col xs={24} md={12}>
              <img
                src="/assets/art/conductor.webp"
                alt="Orcha Solutions Inc. engineering leadership"
                width={1500}
                height={1000}
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: 10,
                  border: "1px solid #2E1F4D",
                  display: "block",
                }}
              />
            </Col>
          </Row>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          backgroundColor: "#05020A",
          padding: "88px 24px",
          textAlign: "center",
          borderTop: "1px solid rgba(46, 31, 77, 0.35)",
        }}
      >
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <h2
            style={{
              margin: "0 0 14px",
              fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)",
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            Ready to Build Something Remarkable?
          </h2>
          <p style={{ margin: "0 0 28px", fontSize: 15.5, lineHeight: 1.65, color: "#A199B8" }}>
            Let&apos;s explore how Orcha Solutions Inc. can accelerate your next big idea — from
            concept to production-ready software.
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
              Start Your Project →
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
