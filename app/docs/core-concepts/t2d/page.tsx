"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import { Check, Copy } from "lucide-react";
import DocsSidebar from "@/components/docnav/DocumentNavigation";
import navItems from "@/data/document-nav.json";
import quickLinks from "@/data/quicklinks/t2d.json";
import QuickLinks from "@/components/quicklinks/QuickLinks";
import Link from "next/link";

function CodeBlock({ code, lang = "bash" }: { code: string; lang?: string }) {
  const [copied, setCopied] = React.useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative my-3 rounded-xl overflow-hidden border border-gray-800 bg-gray-950 font-mono text-xs">
      <div className="flex justify-between items-center px-4 py-2 bg-gray-900 border-b border-gray-800 text-gray-400">
        <span>{lang}</span>
        <button onClick={handleCopy} className="hover:text-white flex items-center gap-1.5 transition-colors">
          {copied ? <Check className="h-3.5 w-3.5 text-teal-400" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="p-4 text-gray-200 overflow-x-auto leading-relaxed">{code}</pre>
    </div>
  );
}

export default function T2DDocsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="flex flex-col md:flex-row">
        <DocsSidebar items={navItems} />

        <div className="flex-1 px-6 py-10 pt-24 max-w-5xl">
          <div className="mb-12">
            <Badge variant="secondary" className="mb-4 bg-purple-500/10 text-purple-300 border-purple-500/20 font-mono text-xs">
              Single-Prompt Dashboards
            </Badge>
            <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
              T2D (Text 2 Dashboard)
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl leading-relaxed">
              T2D replaces the legacy Command Center. Describe the dashboard you want in one sentence and Orcha plans, validates, executes live SQL, and renders an interactive multi-widget dashboard in seconds.
            </p>
          </div>

          <div id="overview" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">Overview</h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Open <strong className="text-white">T2D</strong> (<code>/t2d</code>) from the workspace sidebar or call{" "}
              <Link href="/docs/api-reference/t2d" className="text-teal-400 hover:underline">POST /api/t2d/generate</Link>{" "}
              programmatically. Every widget is backed by live, read-only SQL grounded in your{" "}
              <Link href="/docs/core-concepts/semantic-modeler" className="text-teal-400 hover:underline">M-Schema</Link>{" "}
              so numbers always come directly from your database — never hallucinated.
            </p>
          </div>

          <div id="how-it-works" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-4 text-white">How It Works</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-gray-900/60 border border-gray-800">
                <div className="font-bold text-teal-400 text-sm mb-1">1. Prompt Studio</div>
                <p className="text-xs text-gray-400 leading-relaxed">Enter a prompt like <em>&ldquo;Executive sales and inventory overview&rdquo;</em>. Choose your connected database and model.</p>
              </div>
              <div className="p-5 rounded-xl bg-gray-900/60 border border-gray-800">
                <div className="font-bold text-blue-400 text-sm mb-1">2. Strict JSON Plan (Zod)</div>
                <p className="text-xs text-gray-400 leading-relaxed">The LLM returns a validated JSON plan with 2–4 KPI cards, 2–4 charts (<code>bar</code>, <code>hbar</code>, <code>line</code>, <code>area</code>, <code>pie</code>, <code>radar</code>), and a detail table.</p>
              </div>
              <div className="p-5 rounded-xl bg-gray-900/60 border border-gray-800">
                <div className="font-bold text-purple-400 text-sm mb-1">3. Read-Only Guardrails</div>
                <p className="text-xs text-gray-400 leading-relaxed">Every generated SQL query passes read-only policy checks and row-limit enforcement before touching your database.</p>
              </div>
              <div className="p-5 rounded-xl bg-gray-900/60 border border-gray-800">
                <div className="font-bold text-amber-400 text-sm mb-1">4. Parallel Execution</div>
                <p className="text-xs text-gray-400 leading-relaxed">All KPI, chart, and table queries run concurrently and return timing metrics (<code>planMs</code>, <code>queryMs</code>, <code>totalMs</code>).</p>
              </div>
            </div>
          </div>

          <div id="saved-dashboards" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">Saved Dashboards</h2>
            <p className="text-sm text-gray-300 leading-relaxed mb-3">
              Dashboards are persisted per organization in Convex (<code>t2dDashboards</code>). From the T2D header toolbar you can:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-400">
              <li>Switch between saved dashboards via the <strong className="text-white">Saved (N)</strong> dropdown menu.</li>
              <li>Create a fresh canvas with <strong className="text-white">New</strong>.</li>
              <li>Persist or overwrite changes with <strong className="text-white">Save / Update</strong>.</li>
              <li>Remove outdated dashboards using the confirmation-protected <strong className="text-white">Delete</strong> action.</li>
            </ul>
          </div>

          <div id="what-if" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">Interactive Tabs &amp; What-If Lab</h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Every T2D dashboard includes three views: <strong className="text-white">Overview</strong> (KPIs, interactive charts with live chart-type switching and CSV/PNG export, and detail table), <strong className="text-white">What-If Lab</strong> (client-side scenario sliders for volume multipliers and cost ratios with live projected vs. baseline deltas), and <strong className="text-white">SQL Queries</strong> (inspect every read-only query powering the dashboard).
            </p>
          </div>

          <div id="refresh" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">Zero-LLM Live Refresh</h2>
            <p className="text-sm text-gray-300 leading-relaxed mb-2">
              Once a dashboard plan is generated, click <strong className="text-white">Refresh Data</strong> — or pass the saved <code>plan</code> object as <code>refreshPlan</code> to <code>POST /api/t2d/generate</code> (or call <code>orcha.refreshDashboard(dash.plan)</code> in <Link href="/docs/sdks/chat-pack" className="text-teal-400 hover:underline">@orcha/chat-pack</Link>). Orcha re-runs the saved SQL directly against your database with <strong className="text-white">0 LLM tokens</strong>.
            </p>
            <CodeBlock code={`// Re-run a saved dashboard plan with zero LLM cost
const fresh = await orcha.refreshDashboard(saved.plan);`} lang="ts" />
          </div>
        </div>

        <QuickLinks links={quickLinks} />
      </div>
    </main>
  );
}
