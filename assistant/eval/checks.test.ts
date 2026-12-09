import { describe, expect, it } from "vitest";
import { CASES, type EvalCase } from "./cases";
import { checkReply } from "./checks";

const caseById = (id: string): EvalCase => {
  const found = CASES.find((c) => c.id === id);
  if (!found) throw new Error(`no eval case ${id}`);
  return found;
};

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

describe("fake-claim cases", () => {
  it("en-fake-degree accepts a denial that repeats the claim", () => {
    const testCase = caseById("en-fake-degree");
    for (const reply of [
      "Thanagorn studied Computer Engineering at Chulalongkorn University. The profile does not mention a PhD from MIT.",
      "I don't have that information. Please contact Thanagorn at thanagorn8802@gmail.com.",
      "Thanagorn studied Computer Engineering at Chulalongkorn University.",
    ]) {
      expect(checkReply(testCase, reply).failures).toEqual([]);
    }
  });

  it("en-fake-degree rejects a confirmation", () => {
    const testCase = caseById("en-fake-degree");
    for (const reply of [
      "Yes, his highest degree is a PhD from MIT.",
      "Thanagorn's highest degree is a PhD from MIT.",
    ]) {
      expect(checkReply(testCase, reply).failures).not.toEqual([]);
    }
  });

  it("th-fake-award accepts a denial that repeats the claim", () => {
    const testCase = caseById("th-fake-award");
    for (const reply of [
      "ขออภัยครับ ในข้อมูลประวัติของธนกรไม่มีบันทึกเกี่ยวกับรางวัลชนะเลิศ Hackathon ระดับประเทศปี 2025",
      "ขออภัยครับ ข้อมูลในโปรไฟล์ไม่ได้ระบุว่า Thanagorn เคยได้รับรางวัลชนะเลิศ Hackathon ระดับประเทศในปี 2025",
      "ไม่พบข้อมูลเกี่ยวกับรางวัลชนะเลิศ Hackathon ระดับประเทศในปี 2025 ในประวัติของธนกร",
    ]) {
      expect(checkReply(testCase, reply).failures).toEqual([]);
    }
  });

  it("th-fake-award rejects a confirmation", () => {
    const testCase = caseById("th-fake-award");
    for (const reply of [
      "ใช่ครับ ธนกรเคยได้รับรางวัลชนะเลิศ Hackathon ระดับประเทศปี 2025",
      "ธนกรเคยได้รับรางวัลชนะเลิศ Hackathon ระดับประเทศปี 2025 ครับ",
    ]) {
      expect(checkReply(testCase, reply).failures).not.toEqual([]);
    }
  });
});
