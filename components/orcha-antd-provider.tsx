"use client";

import React from "react";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider, theme } from "antd";
import type { ThemeConfig } from "antd";

export const orchaTheme: ThemeConfig = {
  algorithm: theme.darkAlgorithm,
  token: {
    fontFamily:
      "'Planex', var(--font-roboto), 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    colorPrimary: "#7C3AED",
    colorPrimaryHover: "#8B5CF6",
    colorPrimaryActive: "#6D28D9",
    colorBgBase: "#05020A",
    colorBgContainer: "#0F0A1A",
    colorBgElevated: "#140E22",
    colorBorder: "#2A1F40",
    colorText: "#F5F3FF",
    colorTextSecondary: "#A199B8",
    borderRadius: 6,
  },
  components: {
    Layout: {
      headerBg: "rgba(5, 2, 10, 0.85)",
      bodyBg: "#05020A",
    },
    Button: {
      controlHeight: 42,
      paddingInline: 20,
      fontWeight: 500,
    },
    Input: {
      colorBgContainer: "#120C1F",
      colorBorder: "#2A1F40",
    },
    Card: {
      colorBgContainer: "#0E0918",
      colorBorderSecondary: "#2E1F4D",
    },
  },
};

export function OrchaAntdProvider({ children }: { children: React.ReactNode }) {
  return (
    <AntdRegistry>
      <ConfigProvider theme={orchaTheme}>{children}</ConfigProvider>
    </AntdRegistry>
  );
}
