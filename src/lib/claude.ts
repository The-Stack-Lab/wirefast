import Anthropic from "@anthropic-ai/sdk";
import {
  WIREFRAME_SYSTEM_PROMPT,
  ITERATION_SYSTEM_PROMPT,
} from "./wireframe-system-prompt";

const client = new Anthropic();

function stripFences(text: string): string {
  // Remove ```jsx ... ``` or ```tsx ... ``` or ``` ... ``` wrapping
  return text.replace(/^```(?:jsx|tsx|javascript|js)?\n?/m, "").replace(/\n?```\s*$/m, "").trim();
}

function extractViews(code: string): string[] {
  // Look for VIEWS array definition: const VIEWS = ["View 1", "View 2", ...]
  const match = code.match(/(?:const|let|var)\s+VIEWS\s*=\s*\[([\s\S]*?)\]/);
  if (!match) return ["Default"];
  const raw = match[1];
  const views: string[] = [];
  const re = /["'`](.*?)["'`]/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw)) !== null) {
    views.push(m[1]);
  }
  return views.length > 0 ? views : ["Default"];
}

function extractTitle(_code: string, prompt: string): string {
  return prompt.length <= 60 ? prompt : prompt.slice(0, 57) + "...";
}

export async function generateWireframe(
  prompt: string
): Promise<{ code: string; title: string; views: string[] }> {
  const message = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 16000,
    system: WIREFRAME_SYSTEM_PROMPT,
    messages: [{ role: "user", content: prompt }],
  });

  const raw =
    message.content[0].type === "text" ? message.content[0].text : "";
  const code = stripFences(raw);
  const views = extractViews(code);
  const title = extractTitle(code, prompt);

  return { code, title, views };
}

export async function iterateWireframe(
  existingCode: string,
  prompt: string
): Promise<{ code: string; views: string[] }> {
  const message = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 16000,
    system: ITERATION_SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: `Here is the current wireframe code:\n\n${existingCode}\n\n---\n\nUpdate request: ${prompt}`,
      },
    ],
  });

  const raw =
    message.content[0].type === "text" ? message.content[0].text : "";
  const code = stripFences(raw);
  const views = extractViews(code);

  return { code, views };
}
