import { describe, expect, it } from "vitest";
import type { ProjectItem } from "../data";
import { countWord, kanjiCount } from "../lib/countWords";
import { planProjectRows } from "../lib/projectLayout";

function makeProject(index: number): ProjectItem {
  return {
    id: index,
    slug: `project-${index}`,
    title: `Project ${index}`,
    category: "data",
    categoryLabel: "Data",
    summary: "Synthetic summary",
    description: "Synthetic description",
    focusArea: "Synthetic focus",
    tools: ["Python"],
    image: `assets/proyek/project-${index}.webp`,
  };
}

function buildProjects(count: number): ProjectItem[] {
  return Array.from({ length: count }, (_, index) => makeProject(index + 1));
}

function flattenSlugs(count: number): string[] {
  return planProjectRows(buildProjects(count)).flatMap((row) =>
    row.plates.map((plate) => plate.project.slug),
  );
}

describe("planProjectRows", () => {
  it("returns no rows for an empty collection", () => {
    expect(planProjectRows([])).toEqual([]);
  });

  it("renders a lone project as one full-width row", () => {
    const rows = planProjectRows(buildProjects(1));

    expect(rows).toHaveLength(1);
    expect(rows[0].kind).toBe("single");
    expect(rows[0].plates).toHaveLength(1);
    expect(rows[0].plates[0].layout).toBe("horizontal");
    expect(rows[0].plates[0].className).not.toMatch(/komawari-cut/);
  });

  it("renders two projects as a single pair", () => {
    const rows = planProjectRows(buildProjects(2));

    expect(rows).toHaveLength(1);
    expect(rows[0].kind).toBe("pair");
    expect(rows[0].plates).toHaveLength(2);
    expect(rows[0].plates.every((plate) => plate.size === "lead")).toBe(true);
  });

  it("keeps the seven-project composition unchanged", () => {
    const rows = planProjectRows(buildProjects(7));

    expect(rows.map((row) => row.kind)).toEqual(["pair", "feature", "pair"]);
    expect(rows[1].plates.map((plate) => plate.className)).toEqual([
      "komawari-cut-right-forward md:col-span-5 md:row-span-2",
      "md:col-span-7",
      "md:col-span-7",
    ]);
    expect(rows[2].plates.map((plate) => plate.className)).toEqual([
      "komawari-cut-right-reverse",
      "komawari-cut-left-reverse",
    ]);
  });

  it("adds a trailing single row instead of leaving an empty cell", () => {
    const rows = planProjectRows(buildProjects(8));

    expect(rows.map((row) => row.kind)).toEqual(["pair", "feature", "pair", "single"]);
    expect(rows[3].plates).toHaveLength(1);
    expect(rows[3].plates[0].project.slug).toBe("project-8");
  });

  it("pairs the remaining projects after the feature row", () => {
    const rows = planProjectRows(buildProjects(9));

    expect(rows.map((row) => row.kind)).toEqual(["pair", "feature", "pair", "pair"]);
    expect(rows[3].plates).toHaveLength(2);
  });

  it("skips the feature row when fewer than five projects remain after the pair", () => {
    const rows = planProjectRows(buildProjects(4));

    expect(rows.map((row) => row.kind)).toEqual(["pair", "pair"]);
    expect(rows[1].plates).toHaveLength(2);
  });

  it("alternates komawari cut direction between pairs", () => {
    const rows = planProjectRows(buildProjects(9));
    const pairRows = rows.filter((row) => row.kind === "pair");

    expect(pairRows[0].plates[0].className).toBe("komawari-cut-right-forward");
    expect(pairRows[1].plates[0].className).toBe("komawari-cut-right-reverse");
    expect(pairRows[2].plates[0].className).toBe("komawari-cut-right-forward");
  });

  it("keeps every project in data order with no duplicates", () => {
    for (const count of [1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 13]) {
      const slugs = flattenSlugs(count);
      expect(slugs).toHaveLength(count);
      expect(new Set(slugs).size).toBe(count);
      expect(slugs).toEqual(buildProjects(count).map((project) => project.slug));
    }
  });

  it("gives every row a stable unique id", () => {
    const rows = planProjectRows(buildProjects(12));
    const ids = rows.map((row) => row.id);

    expect(new Set(ids).size).toBe(rows.length);
  });
});

describe("editorial count words", () => {
  it("spells counts up to ninety nine", () => {
    expect(countWord(1)).toBe("one");
    expect(countWord(7)).toBe("seven");
    expect(countWord(18)).toBe("eighteen");
    expect(countWord(21)).toBe("twenty one");
    expect(countWord(20)).toBe("twenty");
    expect(countWord(99)).toBe("ninety nine");
  });

  it("falls back to digits above ninety nine and for invalid input", () => {
    expect(countWord(100)).toBe("100");
    expect(countWord(Number.NaN)).toBe("0");
    expect(countWord(-4)).toBe("zero");
  });

  it("renders kanji numerals for the plate counter", () => {
    expect(kanjiCount(0)).toBe("零");
    expect(kanjiCount(7)).toBe("七");
    expect(kanjiCount(10)).toBe("十");
    expect(kanjiCount(18)).toBe("十八");
    expect(kanjiCount(21)).toBe("二十一");
    expect(kanjiCount(100)).toBe("一百");
    expect(kanjiCount(10000)).toBe("10000");
  });
});
