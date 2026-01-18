// app/api/generate/route.ts

import { generateCatalogPrompt } from "@json-render/core";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";

import { streamText } from "ai";
import { catalog } from "@/lib/catalog";

const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

export async function POST(req: Request) {
  const { prompt } = await req.json();
  const systemPrompt = generateCatalogPrompt(catalog);

  const result = streamText({
    model: openrouter("z-ai/glm-4.5-air:free"),
    system: systemPrompt,
    prompt,
  });

  return new Response(result.textStream, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
