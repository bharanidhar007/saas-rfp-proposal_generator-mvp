// Minimal OpenAI wrapper. Adjust to the client you use.
const { OpenAI } = require('openai');
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function generateStructuredDraft(rawText) {
  const system = `You are an expert technical proposal writer. Given input vendor info, requirements, and uploaded RFP material, produce JSON with these fields: executive_summary, scope, solution_overview, technical_approach, security, timeline, pricing_summary, assumptions, next_steps. Output only valid JSON.`;
  const prompt = `RFP text:\n${rawText}\n\nReturn only JSON.`;

  const resp = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
    messages: [{role:'system', content: system}, {role:'user', content: prompt}],
    temperature: 0.2,
    max_tokens: 1500
  });

  const text = resp.choices?.[0]?.message?.content || '';
  try {
    return JSON.parse(text);
  } catch (e) {
    const match = text.match(/\{[\s\S]*\}$/);
    if(match) return JSON.parse(match[0]);
    // fallback: wrap the rawText into a minimal JSON
    return { executive_summary: rawText.slice(0,400), scope: '', solution_overview: '' };
  }
}

module.exports = { generateStructuredDraft };
