import Groq from "groq-sdk";
import fetch from "node-fetch";

// async function getGroqModels() {
//   const apiKey = process.env.GROQ_API_KEY;

//   if (!apiKey) {
//     console.error("❌ GROQ_API_KEY missing in .env");
//     return;
//   }

//   const url = "https://api.groq.com/openai/v1/models";

//   const headers = {
//     Authorization: `Bearer ${apiKey}`,
//     "Content-Type": "application/json",
//   };

//   try {
//     const res = await fetch(url, { headers });
//     const data = await res.json();

//     const models = data?.data || [];

//     const activeModels = models.filter((m) => m.active === true);

//     console.log("\n✅ Active Models:");
//     activeModels.forEach((model) => console.log(" -", model.id));
//   } catch (err) {
//     console.error("❌ Error fetching models:", err);
//   }
// }


export async function generateTaskSuggestion(prompt: string) {
  const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

  try {
    const res = await client.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 80,
    });

    const msg = res.choices[0]?.message;

    // Models like GPT-OSS sometimes return reasoning instead of content
    const output =
      msg?.content && msg.content.trim() !== ""
        ? msg.content
        : msg?.reasoning || "No suggestion available";

    console.log("AI Response:", msg);

    return output;
  } catch (err) {
    console.error("AI Suggestion Error:", err);
    return "Error generating suggestion.";
  }
}

