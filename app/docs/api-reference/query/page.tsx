"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import { Check, Copy } from "lucide-react";
import DocsSidebar from "@/components/docnav/DocumentNavigation";
import navItems from "@/data/document-nav.json";
import quickLinks from "@/data/quicklinks/query-api.json";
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

export default function QueryApiPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="flex flex-col md:flex-row">
        <DocsSidebar items={navItems} />

        <div className="flex-1 px-6 py-10 pt-24 max-w-5xl">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-teal-500/20 text-teal-300 border-teal-500/30 font-mono text-xs">POST</Badge>
              <span className="font-mono text-sm text-gray-400">/api/v1/query</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
              Text-to-SQL JSON API
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl leading-relaxed">
              The primary REST endpoint for external apps and SDKs. Send a natural-language question and receive M-Schema grounded SQL, validated read-only execution results, column metadata, and latency timings in a single JSON response.
            </p>
          </div>

          <div id="overview" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">Overview</h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Authenticate with <code>Authorization: Bearer &lt;API_KEY&gt;</code> or <code>x-api-key: &lt;API_KEY&gt;</code>. Supports CORS preflight (<code>OPTIONS</code>), per-key rate limiting, read-only SQL enforcement, and automatic 1-shot execution-error self-correction. Test it interactively inside the <strong className="text-white">API Playground</strong> tab of <code>/developers</code>.
            </p>
          </div>

          <div id="request" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-4 text-white">Request Body</h2>
            <div className="overflow-x-auto rounded-xl border border-gray-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-900 text-gray-300 border-b border-gray-800 font-mono">
                  <tr>
                    <th className="px-4 py-3">Field</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Required</th>
                    <th className="px-4 py-3">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800 bg-gray-950 text-gray-300">
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-teal-400">question</td>
                    <td className="px-4 py-2.5 font-mono">string</td>
                    <td className="px-4 py-2.5">Yes</td>
                    <td className="px-4 py-2.5 text-gray-400">Natural-language question about your connected database.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-teal-400">configId</td>
                    <td className="px-4 py-2.5 font-mono">string</td>
                    <td className="px-4 py-2.5">No</td>
                    <td className="px-4 py-2.5 text-gray-400">Target database connection ID (defaults to key&apos;s default database).</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-teal-400">modelId</td>
                    <td className="px-4 py-2.5 font-mono">string</td>
                    <td className="px-4 py-2.5">No</td>
                    <td className="px-4 py-2.5 text-gray-400">Model override (e.g. <code>gemini:gemini-helium</code>, <code>claude:claude-sonnet-5-6</code>).</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-teal-400">maxRows</td>
                    <td className="px-4 py-2.5 font-mono">number</td>
                    <td className="px-4 py-2.5">No</td>
                    <td className="px-4 py-2.5 text-gray-400">Enforced row cap wrapped around queries without an explicit limit.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-teal-400">execute</td>
                    <td className="px-4 py-2.5 font-mono">boolean</td>
                    <td className="px-4 py-2.5">No</td>
                    <td className="px-4 py-2.5 text-gray-400">Defaults to <code>true</code>. Set <code>false</code> to return generated SQL without running it.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div id="examples" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">Example Request</h2>
            <CodeBlock code={`curl -X POST http://localhost:3000/api/v1/query \\
  -H "Authorization: Bearer YOUR_ORCHA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "question": "Which products have fewer than 10 units in stock?",
    "maxRows": 50,
    "execute": true
  }'`} lang="bash" />
          </div>

          <div id="response" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">Response Format</h2>
            <CodeBlock code={`{
  "success": true,
  "question": "Which products have fewer than 10 units in stock?",
  "database": { "id": "cfg_...", "name": "toysoldier", "type": "postgres" },
  "model": "gemini:gemini-helium",
  "sql": "SELECT name, stock, price FROM products WHERE stock < 10 ORDER BY stock ASC LIMIT 50",
  "summary": "Found 3 products currently below 10 units in stock.",
  "columns": ["name", "stock", "price"],
  "rows": [
    { "name": "Viper 5.1 Hi-Capa Match", "stock": 3, "price": 10500 }
  ],
  "rowCount": 3,
  "truncated": false,
  "retried": false,
  "executed": true,
  "perf": { "sqlGenMs": 640, "execMs": 14, "totalMs": 654 }
}`} lang="json" />
          </div>

          <div id="sql-only" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">SQL-Only Mode</h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Pass <code>&quot;execute&quot;: false</code> when you want Orcha to compile and validate read-only SQL against your M-Schema while your own backend executes the query against a private network or replica.
            </p>
          </div>

          <div id="errors" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-4 text-white">Status Codes</h2>
            <div className="space-y-2 text-xs font-mono">
              <div className="p-3 rounded-lg bg-gray-950 border border-gray-800"><span className="text-emerald-400 font-bold">200 OK</span> — Query succeeded (check <code>success</code> field).</div>
              <div className="p-3 rounded-lg bg-gray-950 border border-gray-800"><span className="text-amber-400 font-bold">400 Bad Request</span> — Missing or invalid <code>question</code> / SQL blocked by read-only policy.</div>
              <div className="p-3 rounded-lg bg-gray-950 border border-gray-800"><span className="text-rose-400 font-bold">401 Unauthorized</span> — Missing or invalid API key.</div>
              <div className="p-3 rounded-lg bg-gray-950 border border-gray-800"><span className="text-rose-400 font-bold">429 Too Many Requests</span> — API key rate limit exceeded.</div>
            </div>
          </div>
        </div>

        <QuickLinks links={quickLinks} />
      </div>
    </main>
  );
}
