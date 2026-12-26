"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import { Check, Copy } from "lucide-react";
import DocsSidebar from "@/components/docnav/DocumentNavigation";
import navItems from "@/data/document-nav.json";
import quickLinks from "@/data/quicklinks/sdk-chat-pack.json";
import QuickLinks from "@/components/quicklinks/QuickLinks";
import Link from "next/link";

function CodeBlock({ code, lang = "tsx" }: { code: string; lang?: string }) {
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

export default function ChatPackSdkPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="flex flex-col md:flex-row">
        <DocsSidebar items={navItems} />

        <div className="flex-1 px-6 py-10 pt-24 max-w-5xl">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <Badge variant="secondary" className="bg-teal-500/10 text-teal-300 border-teal-500/20 font-mono text-xs">
                Universal JS / TS SDK
              </Badge>
              <Badge variant="outline" className="border-gray-800 text-gray-400 font-mono text-xs">
                @orcha/chat-pack
              </Badge>
              <Badge variant="outline" className="border-gray-800 text-gray-400 font-mono text-xs">
                7.2 KB Widget Bundle
              </Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
              Orcha Chat Pack SDK
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl leading-relaxed">
              One lightweight SDK for every JavaScript frontend. Drop M-Schema grounded Text-to-SQL chat, live result tables, CSV export, and single-prompt T2D dashboards into{" "}
              <strong className="text-white">React, Next.js, Vue, Angular, or plain HTML</strong> with zero style conflicts.
            </p>
          </div>

          {/* Overview */}
          <div id="overview" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">Overview</h2>
            <div className="p-6 rounded-2xl bg-gray-900/60 border border-gray-800 space-y-3 text-sm text-gray-300 leading-relaxed">
              <p>
                <code>@orcha/chat-pack</code> connects directly to your Orcha Agent OS{" "}
                <Link href="/docs/api-reference/query" className="text-teal-400 hover:underline">/api/v1/query</Link>,{" "}
                <Link href="/docs/api-reference/t2d" className="text-teal-400 hover:underline">/api/t2d/generate</Link>, and{" "}
                <Link href="/docs/api-reference/chat" className="text-teal-400 hover:underline">/api/chat</Link> endpoints using an API key issued in the Developer Portal (<code>/developers</code>).
              </p>
              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-gray-950 border border-gray-800">
                  <div className="font-bold text-teal-400 text-xs mb-1">React / Next.js Native</div>
                  <div className="text-xs text-gray-400">Drop-in <code>&lt;OrchaChat /&gt;</code> component (inline or floating bubble) plus headless <code>useOrchaQuery</code> and <code>useOrchaClient</code> hooks.</div>
                </div>
                <div className="p-3.5 rounded-xl bg-gray-950 border border-gray-800">
                  <div className="font-bold text-cyan-400 text-xs mb-1">Framework-Agnostic Web Component</div>
                  <div className="text-xs text-gray-400"><code>&lt;orcha-chat&gt;</code> uses Shadow DOM isolation so Tailwind, Bootstrap, or Angular Material never break widget styles.</div>
                </div>
                <div className="p-3.5 rounded-xl bg-gray-950 border border-gray-800">
                  <div className="font-bold text-purple-400 text-xs mb-1">T2D Dashboard Support</div>
                  <div className="text-xs text-gray-400">Generate full multi-widget dashboards from one prompt and refresh live SQL anytime with zero LLM tokens.</div>
                </div>
                <div className="p-3.5 rounded-xl bg-gray-950 border border-gray-800">
                  <div className="font-bold text-amber-400 text-xs mb-1">Built-In Data UX</div>
                  <div className="text-xs text-gray-400">Light/dark themes, starter suggestion pills, latency badges, CSV download, and optional SQL inspection toggle.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Installation */}
          <div id="installation" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">Installation &amp; Build</h2>
            <p className="text-sm text-gray-300 mb-2">
              Install from your package registry or build locally from the <code>orcha-chat-pack</code> repository:
            </p>
            <CodeBlock code={`# Install in an app
pnpm add @orcha/chat-pack

# Or build the standalone SDK repo locally
cd orcha-chat-pack
pnpm install
pnpm build`} lang="bash" />
            <p className="text-xs text-gray-400 mt-2">
              React (<code>&gt;=18</code>) is an optional peer dependency — non-React apps using <code>@orcha/chat-pack</code> or <code>&lt;orcha-chat&gt;</code> do not need React installed.
            </p>
          </div>

          {/* React & Next.js */}
          <div id="react" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">React &amp; Next.js</h2>
            <p className="text-sm text-gray-300 mb-2 leading-relaxed">
              Use <code>&lt;OrchaChat /&gt;</code> for an instant inline or floating database chat widget. In Next.js App Router, add <code>&quot;use client&quot;</code> at the top of the file:
            </p>
            <CodeBlock code={`"use client";
import { OrchaChat } from "@orcha/chat-pack/react";

export default function AnalyticsPage() {
  return (
    <OrchaChat
      baseUrl="http://localhost:3000"
      apiKey={process.env.NEXT_PUBLIC_ORCHA_API_KEY!}
      mode="inline"       // "inline" | "floating"
      theme="dark"        // "light" | "dark"
      title="Orcha Data Assistant"
      suggestions={[
        "Top 5 products by price",
        "Which items are low on stock?",
      ]}
      showSqlToggle
      height={560}
      maxRows={50}
    />
  );
}`} lang="tsx" />

            <h3 className="text-lg font-bold text-white mt-6 mb-2">Headless Hook (<code>useOrchaQuery</code>)</h3>
            <p className="text-sm text-gray-300 mb-2 leading-relaxed">
              Prefer your own UI components? Use <code>useOrchaQuery</code> to manage loading, error, and result state:
            </p>
            <CodeBlock code={`import { useOrchaQuery } from "@orcha/chat-pack/react";

export function QuickAsk() {
  const { ask, data, loading, error, reset } = useOrchaQuery({
    baseUrl: "http://localhost:3000",
    apiKey: process.env.NEXT_PUBLIC_ORCHA_API_KEY!,
    modelId: "gemini:gemini-helium",
  });

  return (
    <div>
      <button onClick={() => ask("Top 5 customers by revenue")} disabled={loading}>
        {loading ? "Querying..." : "Run Query"}
      </button>
      {error && <p>{error}</p>}
      {data?.sql && <pre>{data.sql}</pre>}
      {data?.rows && <pre>{JSON.stringify(data.rows, null, 2)}</pre>}
      {data && <button onClick={reset}>Clear</button>}
    </div>
  );
}`} lang="tsx" />
          </div>

          {/* Web Component */}
          <div id="web-component" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">Vue, Angular, Svelte &amp; Plain HTML</h2>
            <p className="text-sm text-gray-300 mb-2 leading-relaxed">
              Load the zero-build global bundle (<code>dist/orcha-widget.global.js</code>, ~7.2 KB) or import <code>@orcha/chat-pack/web-component</code>, then place the <code>&lt;orcha-chat&gt;</code> element anywhere in your template:
            </p>
            <CodeBlock code={`<orcha-chat
  base-url="http://localhost:3000"
  api-key="YOUR_API_KEY"
  theme="dark"
  title="Orcha SQL Assistant"
  placeholder="Ask anything about your database..."
></orcha-chat>

<script src="./dist/orcha-widget.global.js"></script>`} lang="html" />
            <p className="text-xs text-gray-400 mt-2">
              Works identically in Vue templates, Angular components (add <code>CUSTOM_ELEMENTS_SCHEMA</code>), Svelte, Laravel Blade, WordPress, and static HTML pages.
            </p>
          </div>

          {/* Core TypeScript Client */}
          <div id="client" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">Core TypeScript Client</h2>
            <p className="text-sm text-gray-300 mb-2 leading-relaxed">
              Use <code>createOrchaClient</code> directly in Node.js, edge runtimes, server actions, or any JS framework:
            </p>
            <CodeBlock code={`import { createOrchaClient } from "@orcha/chat-pack";

const orcha = createOrchaClient({
  baseUrl: "http://localhost:3000",
  apiKey: process.env.ORCHA_API_KEY!,
  // optional defaults:
  // configId: "your-db-config-id",
  // modelId: "gemini:gemini-helium",
});

// 1. Text-to-SQL JSON (/api/v1/query)
const res = await orcha.query("Which items are low on stock?", {
  maxRows: 50,
  execute: true, // set false for SQL-only mode
});
console.log(res.sql, res.rows, res.perf);

// 2. Single-Prompt Dashboard (/api/t2d/generate)
const dash = await orcha.generateDashboard("Executive sales and inventory overview");
console.log(dash.dashboard?.title, dash.dashboard?.kpis);

// 3. Zero-LLM Live Refresh (re-runs saved SQL with 0 tokens)
const fresh = await orcha.refreshDashboard(dash.plan);

// 4. Streaming Chat SSE (/api/chat)
await orcha.chatStream(
  [{ role: "user", content: "Summarize top product categories" }],
  (chunk) => process.stdout.write(chunk)
);`} lang="ts" />
          </div>

          {/* Props & Attributes */}
          <div id="props" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-4 text-white">Component Props &amp; HTML Attributes</h2>
            <div className="overflow-x-auto rounded-xl border border-gray-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-900 text-gray-300 border-b border-gray-800 font-mono">
                  <tr>
                    <th className="px-4 py-3">React Prop</th>
                    <th className="px-4 py-3">Web Component Attr</th>
                    <th className="px-4 py-3">Type / Values</th>
                    <th className="px-4 py-3">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800 bg-gray-950 text-gray-300">
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-teal-400">baseUrl</td>
                    <td className="px-4 py-2.5 font-mono text-cyan-400">base-url</td>
                    <td className="px-4 py-2.5 font-mono">string</td>
                    <td className="px-4 py-2.5 text-gray-400">Orcha server base URL (e.g. <code>http://localhost:3000</code>).</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-teal-400">apiKey</td>
                    <td className="px-4 py-2.5 font-mono text-cyan-400">api-key</td>
                    <td className="px-4 py-2.5 font-mono">string</td>
                    <td className="px-4 py-2.5 text-gray-400">API key generated from <code>/developers</code>.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-teal-400">configId</td>
                    <td className="px-4 py-2.5 font-mono text-cyan-400">config-id</td>
                    <td className="px-4 py-2.5 font-mono">string?</td>
                    <td className="px-4 py-2.5 text-gray-400">Optional target database connection ID.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-teal-400">modelId</td>
                    <td className="px-4 py-2.5 font-mono text-cyan-400">model-id</td>
                    <td className="px-4 py-2.5 font-mono">string?</td>
                    <td className="px-4 py-2.5 text-gray-400">Optional model override (e.g. <code>gemini:gemini-helium</code>).</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-teal-400">theme</td>
                    <td className="px-4 py-2.5 font-mono text-cyan-400">theme</td>
                    <td className="px-4 py-2.5 font-mono">&quot;light&quot; | &quot;dark&quot;</td>
                    <td className="px-4 py-2.5 text-gray-400">Color scheme for the widget UI.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-teal-400">mode</td>
                    <td className="px-4 py-2.5 font-mono text-gray-500">—</td>
                    <td className="px-4 py-2.5 font-mono">&quot;inline&quot; | &quot;floating&quot;</td>
                    <td className="px-4 py-2.5 text-gray-400">Embed inside a layout or render as a floating bubble.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-teal-400">title / placeholder</td>
                    <td className="px-4 py-2.5 font-mono text-cyan-400">title / placeholder</td>
                    <td className="px-4 py-2.5 font-mono">string?</td>
                    <td className="px-4 py-2.5 text-gray-400">Customize widget header and input placeholder.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-teal-400">showSqlToggle</td>
                    <td className="px-4 py-2.5 font-mono text-gray-500">—</td>
                    <td className="px-4 py-2.5 font-mono">boolean?</td>
                    <td className="px-4 py-2.5 text-gray-400">Show/hide toggle to inspect generated SQL (default <code>false</code>).</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-teal-400">maxRows / height</td>
                    <td className="px-4 py-2.5 font-mono text-gray-500">—</td>
                    <td className="px-4 py-2.5 font-mono">number?</td>
                    <td className="px-4 py-2.5 text-gray-400">Row limit (default <code>50</code>) and inline height (default <code>560</code>).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Local Examples */}
          <div id="examples" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-3 text-white">Try the Local Examples</h2>
            <p className="text-sm text-gray-300 mb-2">
              The <code>orcha-chat-pack</code> repository ships with runnable demos under <code>examples/</code>:
            </p>
            <CodeBlock code={`# 1. React + Vite interactive demo (inline/floating & light/dark toggle)
cd orcha-chat-pack/examples/react-vite
pnpm dev
# Open http://localhost:5173 and paste an API key from Orcha's Developers page

# 2. Zero-build HTML / Vue / Angular demo
# After running pnpm build at the repo root, open:
# examples/vanilla-vue-angular.html`} lang="bash" />
          </div>

          {/* Exports Reference */}
          <div id="reference" className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-4 text-white">Package Entry Points</h2>
            <div className="overflow-x-auto rounded-xl border border-gray-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-900 text-gray-300 border-b border-gray-800 font-mono">
                  <tr>
                    <th className="px-4 py-3">Export</th>
                    <th className="px-4 py-3">Entry Point</th>
                    <th className="px-4 py-3">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800 bg-gray-950 text-gray-300">
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-white">OrchaClient / createOrchaClient</td>
                    <td className="px-4 py-2.5 font-mono text-teal-400">@orcha/chat-pack</td>
                    <td className="px-4 py-2.5 text-gray-400">Typed client for <code>/api/v1/query</code>, <code>/api/t2d/generate</code>, and <code>/api/chat</code>.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-white">OrchaChat</td>
                    <td className="px-4 py-2.5 font-mono text-teal-400">@orcha/chat-pack/react</td>
                    <td className="px-4 py-2.5 text-gray-400">Ready-to-use inline or floating chat widget.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-white">useOrchaClient / useOrchaQuery</td>
                    <td className="px-4 py-2.5 font-mono text-teal-400">@orcha/chat-pack/react</td>
                    <td className="px-4 py-2.5 text-gray-400">Headless React hooks for custom UIs.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-white">OrchaChatElement / &lt;orcha-chat&gt;</td>
                    <td className="px-4 py-2.5 font-mono text-teal-400">@orcha/chat-pack/web-component</td>
                    <td className="px-4 py-2.5 text-gray-400">Framework-agnostic Shadow DOM custom element.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-white">orcha-widget.global.js</td>
                    <td className="px-4 py-2.5 font-mono text-teal-400">dist/orcha-widget.global.js</td>
                    <td className="px-4 py-2.5 text-gray-400">Zero-build drop-in <code>&lt;script&gt;</code> bundle (~7.2 KB).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

        <QuickLinks links={quickLinks} />
      </div>
    </main>
  );
}
