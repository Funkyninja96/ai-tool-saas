"use client";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [suggestions, setSuggestions] = useState([]);

  async function getSuggestions() {
    if (!input.trim()) return;

    setLoading(true);
    setResults([]);

    const res = await fetch("/api/suggest", {
      method: "POST",
      body: JSON.stringify({ requirement: input })
    });

    const data = await res.json();
    setResults(data);
    setSuggestions([]);
    setLoading(false);
  }

  // 🔹 Suggestions Data
  const suggestionList = [
    "Build AI app",
    "Video editing AI",
    "AI voice generator",
    "Image generator",
    "AI coding assistant",
    "Marketing AI tools",
    "AI for research",
    "YouTube automation AI"
  ];

  function handleInputChange(e) {
    const value = e.target.value;
    setInput(value);

    if (!value) return setSuggestions([]);

    const filtered = suggestionList.filter(s =>
      s.toLowerCase().includes(value.toLowerCase())
    );

    setSuggestions(filtered.slice(0, 5));
  }

  // 🔹 Categories
  const categories = [
    "All","Development","Video","Image","Audio","Coding",
    "Writing","Chat","Productivity","Marketing","Research"
  ];

  const filteredResults =
    activeCategory === "All"
      ? results
      : results.filter((t) => t.category === activeCategory);

  // 🔹 Trending
  const trendingTools = [
    { name: "ChatGPT", icon: "🤖" },
    { name: "Midjourney", icon: "🎨" },
    { name: "Runway", icon: "🎬" },
    { name: "Cursor", icon: "💻" },
    { name: "Perplexity", icon: "🔎" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white px-6 py-12">

      {/* HEADER */}
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold">
          Find the <span className="text-emerald-400">Perfect AI Tool</span>
        </h1>
        <p className="text-slate-400 mt-4 text-lg">
          Discover the best AI tools instantly 🚀
        </p>
      </div>

      {/* TRENDING */}
      <div className="max-w-4xl mx-auto mt-6 flex flex-wrap gap-3 justify-center">
        {trendingTools.map((tool, i) => (
          <button
            key={i}
            onClick={() => setInput(tool.name)}
            className="px-4 py-2 bg-slate-900 border border-slate-700 rounded-full text-sm hover:bg-slate-800"
          >
            {tool.icon} {tool.name}
          </button>
        ))}
      </div>

      {/* INPUT */}
      <div className="max-w-3xl mx-auto mt-8 relative">
        <textarea
          value={input}
          onChange={handleInputChange}
          placeholder="e.g. Build AI app, edit videos..."
          className="w-full p-5 rounded-2xl bg-slate-900 border border-slate-700 outline-none focus:ring-2 focus:ring-emerald-500 text-lg"
        />

        {/* SUGGESTIONS */}
        {suggestions.length > 0 && (
          <div className="absolute w-full bg-slate-900 border border-slate-700 rounded-xl mt-2 z-10">
            {suggestions.map((s, i) => (
              <div
                key={i}
                onClick={() => {
                  setInput(s);
                  setSuggestions([]);
                }}
                className="p-3 hover:bg-slate-800 cursor-pointer text-sm"
              >
                {s}
              </div>
            ))}
          </div>
        )}

        <button
          onClick={getSuggestions}
          disabled={loading}
          className="mt-4 w-full bg-emerald-500 hover:bg-emerald-600 py-3 rounded-xl font-semibold transition disabled:opacity-50"
        >
          {loading ? "Searching..." : "Get Suggestions"}
        </button>
      </div>

      {/* CATEGORY FILTER */}
      {results.length > 0 && (
        <div className="max-w-6xl mx-auto mt-8 flex flex-wrap gap-3 justify-center">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm border transition
                ${
                  activeCategory === cat
                    ? "bg-emerald-500 text-white"
                    : "bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* LOADING */}
      {loading && (
        <div className="text-center mt-10 text-emerald-400 animate-pulse">
          🔍 Finding best AI tools...
        </div>
      )}

      {/* EMPTY */}
      {!loading && results.length === 0 && (
        <p className="text-center mt-10 text-slate-500">
          Try searching something like "AI video editor"
        </p>
      )}

      {/* RESULTS */}
      <div className="max-w-6xl mx-auto mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResults.map((t, i) => (
          <div key={i} className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-emerald-500/30 hover:-translate-y-1 transition">

            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">
                {t.icon} {t.name}
              </h3>

              <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded">
                {t.category}
              </span>
            </div>

            <p className="text-slate-400 mt-3 text-sm">
              {t.why}
            </p>

            <a
              href={t.url}
              target="_blank"
              className="mt-5 block text-center py-2 rounded-lg bg-white text-black hover:bg-emerald-400 transition"
            >
              Visit Tool →
            </a>

          </div>
        ))}
      </div>

    </div>
  );
}