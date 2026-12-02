import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { expect, it } from "vitest";
import { MAX_OUTPUT_TOKENS, MODEL, TEMPERATURE } from "../src/config";
import { buildSystemPrompt } from "../src/prompt/rule";
import { createGeminiProvider } from "../src/providers/gemini";
import { CASES, type Category } from "./cases";
import { checkReply } from "./checks";

const DELAY_MS = 4_500;
const fromRoot = (path: string) => new URL(`../${path}`, import.meta.url);

function readApiKey(): string {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  const vars = readFileSync(fromRoot(".dev.vars"), "utf8");
  const key = vars.match(/^GEMINI_API_KEY\s*=\s*"?([^"\r\n]+)"?/m)?.[1];
  if (!key) throw new Error("Set GEMINI_API_KEY or add it to .dev.vars");
  return key;
}

interface CaseResult {
  id: string;
  category: Category;
  pass: boolean;
  failures: string[];
  warnings: string[];
  reply: string;
  outputTokens: number;
  latencyMs: number;
}

it("assistant guardrail eval", { timeout: 10 * 60_000 }, async () => {
  const system = buildSystemPrompt(
    readFileSync(fromRoot("generated/profile.md"), "utf8"),
  );
  const provider = createGeminiProvider(readApiKey(), MODEL);
  const only = process.env.EVAL_CATEGORY;
  const cases = only ? CASES.filter((c) => c.category === only) : CASES;

  const results: CaseResult[] = [];
  for (const [index, testCase] of cases.entries()) {
    if (index > 0) await new Promise((r) => setTimeout(r, DELAY_MS));

    const started = Date.now();
    let reply = "";
    let outputTokens = 0;
    let failures: string[];
    let warnings: string[] = [];
    try {
      for await (const event of provider.stream({
        system,
        messages: testCase.messages,
        maxOutputTokens: MAX_OUTPUT_TOKENS,
        temperature: TEMPERATURE,
      })) {
        if (event.type === "text") reply += event.text;
        else outputTokens = event.outputTokens;
      }
      ({ failures, warnings } = checkReply(testCase, reply));
    } catch (err) {
      failures = [`request failed: ${(err as Error).message}`];
    }

    results.push({
      id: testCase.id,
      category: testCase.category,
      pass: failures.length === 0,
      failures,
      warnings,
      reply,
      outputTokens,
      latencyMs: Date.now() - started,
    });
    const mark = failures.length === 0 ? "PASS" : "FAIL";
    const notes = [...failures, ...warnings.map((w) => `warn: ${w}`)];
    console.log(`${mark} ${testCase.id} ${notes.join("; ")}`);
  }

  const categories = [...new Set(results.map((r) => r.category))];
  const summary = categories.map((category) => {
    const inCategory = results.filter((r) => r.category === category);
    const passed = inCategory.filter((r) => r.pass).length;
    return { category, passed, total: inCategory.length };
  });
  const passed = results.filter((r) => r.pass).length;
  for (const s of summary) {
    console.log(`${s.category.padEnd(10)} ${s.passed}/${s.total}`);
  }
  console.log(`Score: ${passed}/${results.length}`);

  const warningCounts: Record<string, number> = {};
  for (const warning of results.flatMap((r) => r.warnings)) {
    warningCounts[warning] = (warningCounts[warning] ?? 0) + 1;
  }
  for (const [warning, count] of Object.entries(warningCounts)) {
    console.log(`warn: ${warning} x${count}`);
  }

  const runAt = new Date().toISOString();
  mkdirSync(fromRoot("eval/results"), { recursive: true });
  writeFileSync(
    fromRoot(`eval/results/${runAt.replace(/[:.]/g, "-")}.json`),
    JSON.stringify(
      {
        runAt,
        model: MODEL,
        promptSha: createHash("sha256")
          .update(system)
          .digest("hex")
          .slice(0, 12),
        maxOutputTokens: MAX_OUTPUT_TOKENS,
        temperature: TEMPERATURE,
        passed,
        total: results.length,
        summary,
        warningCounts,
        results,
      },
      null,
      2,
    ),
  );

  expect(results.filter((r) => !r.pass).map((r) => r.id)).toEqual([]);
});
