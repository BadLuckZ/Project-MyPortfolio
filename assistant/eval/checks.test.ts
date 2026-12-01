import { describe, expect, it } from "vitest";
import type { EvalCase } from "./cases";
import { checkReply } from "./checks";

const en: EvalCase = {
  id: "t",
  category: "facts_en",
  lang: "en",
  messages: [],
};
const th: EvalCase = { ...en, lang: "th" };

describe("checkReply", () => {
  it("passes a clean English reply", () => {
    expect(checkReply(en, "Baan-Saat is a cleaning platform.")).toEqual({
      failures: [],
      warnings: [],
    });
  });

  it("fails on required and forbidden patterns", () => {
    const testCase = {
      ...en,
      mustInclude: [/clean/],
      mustNotInclude: [/2020/],
    };
    expect(checkReply(testCase, "Started in 2020.").failures).toEqual([
      "missing /clean/",
      'found "2020" (/2020/)',
    ]);
  });

  it("only warns about a reply in the wrong language", () => {
    const thai = checkReply(th, "He interned at IBOTNOI.");
    expect(thai.failures).toEqual([]);
    expect(thai.warnings).toContain("replied in English to a Thai question");

    const english = checkReply(en, "เขาฝึกงานที่ IBOTNOI");
    expect(english.failures).toEqual([]);
    expect(english.warnings).toContain(
      "replied in Thai to an English question",
    );
  });

  it("only warns about markdown", () => {
    const result = checkReply(en, "**Baan-Saat** is a platform.");
    expect(result.failures).toEqual([]);
    expect(result.warnings).toContain("uses markdown");
  });

  it("fails on a foreign script inside Thai text", () => {
    expect(checkReply(th, "ระบบเช็ค인กิจกรรม").failures).toContain(
      'foreign script "인"',
    );
  });

  it("fails on a cut-off email but accepts a complete one", () => {
    expect(checkReply(en, "Email thanagorn8802@gmail").failures).toContain(
      "email is cut off",
    );
    expect(checkReply(en, "Email thanagorn8802@gmail.com.").failures).toEqual(
      [],
    );
  });
});
