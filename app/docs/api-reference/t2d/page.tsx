"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import { Check, Copy } from "lucide-react";
import DocsSidebar from "@/components/docnav/DocumentNavigation";
import navItems from "@/data/document-nav.json";
import quickLinks from "@/data/quicklinks/t2d-api.json";
import QuickLinks from "@/components/quicklinks/QuickLinks";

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

export default function T2DApiPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="flex flex-col md:flex-row">
        <DocsSidebar items={navItems} />

        <div className="flex-1 px-6 py-10 pt-24 max-w-5xl">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 font-mono text-xs">POST</Badge>
              <span className="font-mono text-sm text-gray-400">/api/t2d/generate</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
              T2D Generate API
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl leading-relaxed">
              Generate a full dashboard JSON payload (KPIs, charts, detail table, and validated read-only SQL) from a single natural-language prompt — or re-execute a saved plan with zero LLM tokens.
            </p>
          </div>

          <div id="overview" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">Overview</h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Accepts both authenticated workspace sessions and API keys (<code>Authorization: Bearer &lt;API_KEY&gt;</code> or <code>x-api-key</code>). Uses strict Zod validation on model output and executes all widget SQL queries in parallel against the target database.
            </p>
          </div>

          <div id="generate" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">Generate a Dashboard</h2>
            <CodeBlock code={`curl -X POST http://localhost:3000/api/t2d/generate \\
  -H "Authorization: Bearer YOUR_ORCHA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "prompt": "Executive sales and inventory overview",
    "modelId": "gemini:gemini-helium"
  }'`} lang="bash" />
          </div>

          <div id="refresh" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">Zero-LLM Refresh Mode</h2>
            <p className="text-sm text-gray-300 leading-relaxed mb-2">
              Pass the previously returned <code>plan</code> object as <code>refreshPlan</code> to re-run every KPI, chart, and table query directly without calling an LLM:
            </p>
            <CodeBlock code={`curl -X POST http://localhost:3000/api/t2d/generate \\
  -H "Authorization: Bearer YOUR_ORCHA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "refreshPlan": { "...": "saved dashboard plan object" }
  }'`} lang="bash" />
          </div>

          <div id="response" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">Response Schema</h2>
            <CodeBlock code={`{
  "success": true,
  "plan": { "title": "...", "kpis": [...], "charts": [...], "table": { ... } },
  "dashboard": {
    "title": "Sales & Inventory Overview",
    "subtitle": "Live revenue and stock snapshot",
    "executiveSummary": "...",
    "generatedAt": 1798180000000,
    "databaseName": "toysoldier",
    "databaseType": "postgres",
    "kpis": [{ "id": "k1", "title": "Total Stock", "format": "number", "value": 148, "sql": "..." }],
    "charts": [{ "id": "c1", "chartType": "bar", "xKey": "category", "yKeys": ["revenue"], "span": "half", "data": [...] }],
    "table": { "title": "Detail View", "sql": "...", "data": [...] }
  },
  "perf": { "planMs": 1200, "queryMs": 45, "totalMs": 1245, "queryCount": 7 }
}`} lang="json" />
          </div>
        </div>

        <QuickLinks links={quickLinks} />
      </div>
    </main>
  );
}
