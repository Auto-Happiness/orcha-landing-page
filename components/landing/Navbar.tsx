"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button, Drawer, Dropdown } from "antd";
import type { MenuProps } from "antd";
import { DownOutlined, MenuOutlined } from "@ant-design/icons";
import logo from "@/assets/definitve-logo.png";
import styles from "./landing.module.css";

const servicesMenuItems: MenuProps["items"] = [
  {
    key: "software-outsourcing",
    label: (
      <Link href="/products/software-development">Software Outsourcing</Link>
    ),
  },
  {
    key: "system-modernization",
    label: <Link href="/#services">System Modernization</Link>,
  },
  {
    key: "enterprise-integrations",
    label: <Link href="/#services">Enterprise Integrations</Link>,
  },
];

const solutionsMenuItems: MenuProps["items"] = [
  {
    key: "orcha-agent-os",
    label: <Link href="/products/orcha-agent-os">Orcha Agent OS</Link>,
  },
  {
    key: "enterprise-solutions",
    label: <Link href="/products/solutions">Enterprise Solutions</Link>,
  },
  {
    key: "documentation",
    label: <Link href="/docs/intro">Developer Documentation</Link>,
  },
];

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className={styles.navbar}>
      <div className={styles.navbarInner}>
        {/* Left: Logo Lockup + Center-Left Desktop Nav Links */}
        <div className={styles.navLeft}>
          <Link href="/" className={styles.brandLink} aria-label="Orcha Solutions Inc. Home">
            <Image
              src={logo}
              alt="Orcha Solutions Inc. Logo"
              width={40}
              height={40}
              className="object-contain"
              priority
            />
            <span className={styles.brandWordmark}>Orcha Solutions Inc.</span>
          </Link>

          <nav className={styles.desktopNavLinks} aria-label="Primary Navigation">
            <Dropdown
              menu={{ items: servicesMenuItems }}
              placement="bottomLeft"
              trigger={["hover", "click"]}
            >
              <button type="button" className={styles.navLink}>
                Services
                <DownOutlined style={{ fontSize: 10 }} />
              </button>
            </Dropdown>

            <Dropdown
              menu={{ items: solutionsMenuItems }}
              placement="bottomLeft"
              trigger={["hover", "click"]}
            >
              <button type="button" className={styles.navLink}>
                Solutions
                <DownOutlined style={{ fontSize: 10 }} />
              </button>
            </Dropdown>

            <Link href="/about" className={styles.navLink}>
              About
            </Link>
            <Link href="/contacts" className={styles.navLink}>
              Contact
            </Link>
          </nav>
        </div>

        {/* Mobile Hamburger (< 992px) */}
        <Button
          type="text"
          icon={<MenuOutlined style={{ fontSize: 20 }} />}
          onClick={() => setDrawerOpen(true)}
          className={styles.mobileMenuBtn}
          aria-label="Open navigation menu"
        />
      </div>

      {/* Mobile Drawer */}
      <Drawer
        title={
          <span className={styles.brandLink}>
            <Image
              src={logo}
              alt="Orcha Solutions Inc. Logo"
              width={32}
              height={32}
              className="object-contain"
            />
            <span className={styles.brandWordmark}>Orcha Solutions Inc.</span>
          </span>
        }
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        size={300}
        styles={{
          header: {
            background: "#05020A",
            borderBottom: "1px solid #1E1630",
          },
          body: {
            background: "#05020A",
            padding: 24,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          },
        }}
      >
        <nav
          style={{ display: "flex", flexDirection: "column", gap: 14 }}
          aria-label="Mobile Navigation"
        >
          <Link
            href="/products/software-development"
            className={styles.navLink}
            onClick={() => setDrawerOpen(false)}
          >
            Services
          </Link>
          <Link
            href="/products/solutions"
            className={styles.navLink}
            onClick={() => setDrawerOpen(false)}
          >
            Solutions
          </Link>
          <Link
            href="/docs/intro"
            className={styles.navLink}
            onClick={() => setDrawerOpen(false)}
          >
            Documentation
          </Link>
          <Link
            href="/about"
            className={styles.navLink}
            onClick={() => setDrawerOpen(false)}
          >
            About
          </Link>
          <Link
            href="/contacts"
            className={styles.navLink}
            onClick={() => setDrawerOpen(false)}
          >
            Contact
          </Link>
        </nav>
      </Drawer>
    </header>
  );
}
