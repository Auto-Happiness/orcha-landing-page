"use client";

import React from "react";
import { Col, Row } from "antd";
import { EnvironmentOutlined, MailOutlined, PhoneOutlined } from "@ant-design/icons";

export default function Contacts() {
  return (
    <main
      style={{
        minHeight: "calc(100vh - 70px)",
        background: "linear-gradient(180deg, #000000 0%, #05020A 45%, #0C0817 100%)",
        color: "#F5F3FF",
        position: "relative",
        overflow: "hidden",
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
          background: "radial-gradient(ellipse, rgba(124, 58, 237, 0.14) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <section
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1120,
          margin: "0 auto",
          padding: "96px 24px 96px",
        }}
      >
        <header style={{ textAlign: "center", marginBottom: 56 }}>
          <h1
            style={{
              margin: "0 0 16px",
              fontSize: "clamp(2.25rem, 4.6vw, 3.25rem)",
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.025em",
              color: "#FFFFFF",
            }}
          >
            Contact Us
          </h1>
          <p
            style={{
              margin: "0 auto",
              maxWidth: 560,
              fontSize: 16,
              lineHeight: 1.6,
              color: "#A199B8",
            }}
          >
            Let&apos;s connect and build high-performance software tailored to your enterprise.
          </p>
        </header>

        <div
          style={{
            background: "#0E0918",
            border: "1px solid #2E1F4D",
            borderRadius: 10,
            padding: "40px 32px",
            marginBottom: 24,
            textAlign: "center",
          }}
        >
          <p
            style={{
              margin: "0 0 10px",
              fontSize: 11.5,
              fontWeight: 500,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#6E6585",
            }}
          >
            HEADQUARTERS
          </p>
          <h2
            style={{
              margin: "0 0 10px",
              fontSize: 28,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            Orcha Solutions Inc.
          </h2>
          <p style={{ margin: 0, fontSize: 15, color: "#A199B8", lineHeight: 1.7 }}>
            JKSA Bldg., Antonio Arnaiz Avenue, Corner Mayor Pio Del Pilar,
            <br />
            City of Makati, Metro Manila, Philippines
          </p>
        </div>

        <Row gutter={[24, 24]}>
          <Col xs={24} md={8}>
            <div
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
                  marginBottom: 16,
                }}
              >
                <EnvironmentOutlined style={{ color: "#9333EA", fontSize: 22 }} />
              </div>
              <h3 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 700, color: "#F5F3FF" }}>
                Office
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: "#A199B8", lineHeight: 1.6 }}>
                Antonio Arnaiz Ave., Makati City, Metro Manila
              </p>
            </div>
          </Col>

          <Col xs={24} md={8}>
            <div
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
                  marginBottom: 16,
                }}
              >
                <PhoneOutlined style={{ color: "#9333EA", fontSize: 22 }} />
              </div>
              <h3 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 700, color: "#F5F3FF" }}>
                Phone
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: "#A199B8", lineHeight: 1.6 }}>
                0992 740 8020
              </p>
            </div>
          </Col>

          <Col xs={24} md={8}>
            <div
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
                  marginBottom: 16,
                }}
              >
                <MailOutlined style={{ color: "#9333EA", fontSize: 22 }} />
              </div>
              <h3 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 700, color: "#F5F3FF" }}>
                Email
              </h3>
              <a
                href="mailto:orcha.support@orcha-solutions.com"
                style={{
                  fontSize: 14,
                  color: "#C084FC",
                  textDecoration: "none",
                  wordBreak: "break-word",
                }}
              >
                orcha.support@orcha-solutions.com
              </a>
            </div>
          </Col>
        </Row>
      </section>
    </main>
  );
}
