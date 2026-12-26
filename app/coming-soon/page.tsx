import React from "react";
import Link from "next/link";

export default function DocsComingSoon() {
  return (
    <main
      style={{
        minHeight: "calc(100vh - 70px)",
        background: "linear-gradient(180deg, #000000 0%, #05020A 50%, #0C0817 100%)",
        color: "#F5F3FF",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "64px 24px",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 600 }}>
        <h1
          style={{
            margin: "0 0 16px",
            fontSize: "clamp(2.5rem, 5vw, 3.75rem)",
            fontWeight: 700,
            letterSpacing: "-0.025em",
            color: "#FFFFFF",
          }}
        >
          Coming Soon
        </h1>
        <p
          style={{
            margin: "0 0 32px",
            fontSize: 16,
            lineHeight: 1.65,
            color: "#A199B8",
          }}
        >
          This section is currently under construction. Explore our documentation or reach out to
          Orcha Solutions Inc. in the meantime.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link
            href="/docs/intro"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              height: 42,
              padding: "0 20px",
              borderRadius: 6,
              backgroundColor: "#7C3AED",
              color: "#FFFFFF",
              fontSize: 14,
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            View Documentation →
          </Link>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              height: 42,
              padding: "0 20px",
              borderRadius: 6,
              backgroundColor: "#0F0A1A",
              border: "1px solid #3B2D5C",
              color: "#FFFFFF",
              fontSize: 14,
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
