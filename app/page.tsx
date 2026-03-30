"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    holdings: "",
    goals: "",
    income: "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const accent = "hsl(60, 70%, 55%)";

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-gray-100 flex flex-col"
      style={{ fontFamily: "system-ui, sans-serif" }}
    >
      <header
        className="border-b px-8 py-5 flex items-center gap-3"
        style={{ borderColor: "rgba(255,255,255,0.1)" }}
      >
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: accent }} />
        <h1 className="text-xl font-bold tracking-tight">
          Dividend Income Strategist & Yield Analyzer
        </h1>
        <span
          className="ml-auto text-xs px-2 py-1 rounded font-mono opacity-60"
          style={{ backgroundColor: "rgba(255,255,255,0.05)", color: accent }}
        >
          #1543
        </span>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-10 flex flex-col gap-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="space-y-1.5">
            <label className="text-sm font-medium opacity-80">Portfolio or Stock Holdings</label>
            <textarea
              className="w-full rounded-lg border text-sm p-3 min-h-[120px] bg-gray-800/60 border-white/10 placeholder-white/30 focus:outline-none focus:border-white/30 resize-none"
              placeholder={"Enter your dividend stocks/portfolio (e.g., VYM 100 shares, O 50 shares, SCHD 80 shares, JEPI 30 shares)"}
              value={form.holdings}
              onChange={(e) => setForm({ ...form, holdings: e.target.value })}
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium opacity-80">Income Goals</label>
            <input
              type="text"
              className="w-full rounded-lg border text-sm p-3 bg-gray-800/60 border-white/10 placeholder-white/30 focus:outline-none focus:border-white/30"
              placeholder={"Describe your income goals (e.g., $500/month passive income, yield > 4%)"}
              value={form.goals}
              onChange={(e) => setForm({ ...form, goals: e.target.value })}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium opacity-80">Target Income (optional)</label>
            <input
              type="text"
              className="w-full rounded-lg border text-sm p-3 bg-gray-800/60 border-white/10 placeholder-white/30 focus:outline-none focus:border-white/30"
              placeholder={"Target monthly or yearly dividend income (e.g., $6,000/year)"}
              value={form.income}
              onChange={(e) => setForm({ ...form, income: e.target.value })}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg font-semibold py-3 px-6 text-sm transition-all disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: accent, color: "#1a1a1a" }}
          >
            {loading ? "Analyzing..." : "Analyze Dividend Strategy"}
          </button>

          {error && <p className="text-red-400 text-sm">{error}</p>}
        </form>

        {result && (
          <div
            className="rounded-xl border p-6 text-sm leading-relaxed"
            style={{ backgroundColor: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.1)" }}
          >
            <div className="prose prose-invert max-w-none">
              <div dangerouslySetInnerHTML={{ __html: result }} />
            </div>
          </div>
        )}
      </main>

      <footer
        className="border-t text-center py-4 text-xs opacity-40"
        style={{ borderColor: "rgba(255,255,255,0.1)" }}
      >
        AI x Finance · Cycle 52 · #1543
      </footer>
    </div>
  );
}