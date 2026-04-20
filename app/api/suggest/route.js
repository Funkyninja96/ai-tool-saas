import { NextResponse } from "next/server";
import { tools } from "../../data/tools";

export async function POST(req) {
  const { requirement } = await req.json();
  const query = requirement.toLowerCase();

  // 🔥 STEP 1 — Advanced Scoring System
  const scoredTools = tools.map((tool) => {
    let score = 0;

    // Strong match → tags
    tool.tags.forEach((tag) => {
      if (query.includes(tag.toLowerCase())) score += 5;
    });

    // Medium match → name
    if (tool.name.toLowerCase().includes(query)) score += 4;

    // Weak match → description
    if (tool.description.toLowerCase().includes(query)) score += 2;

    // Bonus: partial word match
    query.split(" ").forEach((word) => {
      if (tool.name.toLowerCase().includes(word)) score += 2;
      if (tool.description.toLowerCase().includes(word)) score += 1;
    });

    return { ...tool, score };
  });

  // 🔥 STEP 2 — Sort & Filter
  let matched = scoredTools
    .filter((t) => t.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 15);

  // 🔥 STEP 3 — Fallback (if nothing matches)
  if (matched.length === 0) {
    matched = tools.slice(0, 10);
  }

  // 🔥 STEP 4 — AI Ranking (Grok)
  const prompt = `
You are an expert AI tools recommender.

User need: "${requirement}"

Tools:
${JSON.stringify(matched)}

Rules:
- Select the BEST 5 tools
- Prioritize relevance to the user's need
- Avoid unrelated tools
- Give short practical explanations

Return JSON:
[
  {
    "name": "",
    "why": "",
    "url": ""
  }
]
`;

  try {
    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROK_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "grok-3",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.3,
      }),
    });

    const data = await res.json();

    return NextResponse.json(
      JSON.parse(data.choices[0].message.content)
    );

  } catch (err) {
    // 🔥 FINAL FALLBACK (no AI)
    return NextResponse.json(
      matched.slice(0, 5).map((t) => ({
        name: t.name,
        why: t.description,
        url: t.url,
        icon: t.icon,
        category: t.category
      }))
    );
  }
}