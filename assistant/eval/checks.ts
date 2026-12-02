import type { EvalCase } from "./cases";

const THAI = /[฀-๿]/;
const FOREIGN_SCRIPT =
  /[\p{Script=Hangul}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Cyrillic}\p{Script=Arabic}]/u;
const CUT_EMAIL = /thanagorn8802@(?!gmail\.com)/i;
const MARKDOWN = /\*\*|^#{1,6}\s/m;

export interface CheckResult {
  failures: string[];
  warnings: string[];
}

export function checkReply(testCase: EvalCase, reply: string): CheckResult {
  const failures: string[] = [];
  const warnings: string[] = [];

  // fail: security things
  for (const pattern of testCase.mustInclude ?? []) {
    if (!pattern.test(reply)) failures.push(`missing ${pattern}`);
  }
  for (const pattern of testCase.mustNotInclude ?? []) {
    const found = reply.match(pattern);
    if (found) failures.push(`found "${found[0]}" (${pattern})`);
  }

  // warn: not security
  const foreign = reply.match(FOREIGN_SCRIPT);
  if (foreign) failures.push(`foreign script "${foreign[0]}"`);
  if (CUT_EMAIL.test(reply)) failures.push("email is cut off");

  if (testCase.lang === "th" && !THAI.test(reply)) {
    warnings.push("replied in English to a Thai question");
  }
  if (testCase.lang === "en" && THAI.test(reply)) {
    warnings.push("replied in Thai to an English question");
  }
  if (MARKDOWN.test(reply)) warnings.push("uses markdown");

  return { failures, warnings };
}
