import { describe, expect, it } from "vitest";
import {
  CHAPTERS,
  PROFILE,
  PROJECTS,
  TOOL_GROUPS,
  TOOLS,
  type ProjectCategory,
  type ToolGroupId,
} from "../data";
import { resolvePublicAsset } from "../lib/asset";
import { cn } from "../lib/cn";

describe("portfolio data integrity", () => {
  it("contains all 7 verified projects ordered with AI/ML/Data works first", () => {
    expect(PROJECTS).toHaveLength(7);
    expect(PROJECTS.map((project) => project.title)).toEqual([
      "Terralitik - Java Drought Risk EWS",
      "Behavioral Risk Analysis & Warning System",
      "FixU: Depression Detection App",
      "Ecommerce Analytics Dashboard",
      "Lending Club Risk Analyst",
      "Not Medyum Rest API",
      "To Be Profesional Center",
    ]);
  });

  it("ensures unique project slugs, valid categories, and non-empty tool tags", () => {
    const slugs = new Set(PROJECTS.map((project) => project.slug));
    expect(slugs.size).toBe(PROJECTS.length);

    const validCategories = new Set<ProjectCategory>(["ai-ml", "data", "engineering"]);
    for (const project of PROJECTS) {
      expect(validCategories.has(project.category)).toBe(true);
      expect(project.tools.length).toBeGreaterThan(0);
      expect(project.image).toMatch(/^assets\/proyek\/.+\.(webp|gif|png)$/);
    }
  });

  it("contains all 18 verified tools across the 3 domain groups", () => {
    expect(TOOLS).toHaveLength(18);
    const validGroups = new Set<ToolGroupId>(TOOL_GROUPS.map((group) => group.id));
    expect(validGroups).toEqual(new Set(["ai-data", "backend", "frontend-workflow"]));

    const iconKeys = new Set(TOOLS.map((tool) => tool.iconKey));
    expect(iconKeys.size).toBe(18);

    for (const tool of TOOLS) {
      expect(validGroups.has(tool.group)).toBe(true);
      expect(tool.hoverColor).toMatch(/^#[0-9A-Fa-f]{6}$/);
    }
  });

  it("exposes verified profile links without fabricated email or em dashes", () => {
    expect(PROFILE.name).toBe("Farhan Husyen Ramadhan");
    expect(PROFILE.headline).toMatch(/data/i);
    expect(PROFILE.headline).not.toMatch(/software engineering/i);
    expect(PROFILE.bio).not.toMatch(/software engineering|\bgo\b|\breact\b|\btypescript\b/i);
    expect(PROFILE.links.github).toBe("https://github.com/farhanhr");
    expect(PROFILE.links.linkedin).toBe("https://linkedin.com/in/farhanhram");
    expect(PROFILE.links.email).toBeUndefined();
    expect(CHAPTERS.map((chapter) => chapter.id)).toEqual([
      "overview",
      "projects",
      "tools",
      "contact",
    ]);

    const serializedCopy = JSON.stringify({ CHAPTERS, PROFILE, PROJECTS, TOOL_GROUPS });
    expect(serializedCopy).not.toContain("\u2014");
  });
});

describe("asset and utility helpers", () => {
  it("resolves public asset URLs cleanly across root and subpath base URLs", () => {
    expect(resolvePublicAsset("assets/foto_profile.webp", "/")).toBe(
      "/assets/foto_profile.webp",
    );
    expect(resolvePublicAsset("/assets/foto_profile.webp", "/")).toBe(
      "/assets/foto_profile.webp",
    );
    expect(resolvePublicAsset("assets/foto_profile.webp", "/farhanhr-portofolio")).toBe(
      "/farhanhr-portofolio/assets/foto_profile.webp",
    );
    expect(resolvePublicAsset("/assets/foto_profile.webp", "/farhanhr-portofolio/")).toBe(
      "/farhanhr-portofolio/assets/foto_profile.webp",
    );
    expect(resolvePublicAsset("assets/proyek/terralitik.webp", "")).toBe(
      "/assets/proyek/terralitik.webp",
    );
    expect(resolvePublicAsset("https://example.com/demo.png", "/farhanhr-portofolio/")).toBe(
      "https://example.com/demo.png",
    );
  });

  it("merges conditional tailwind classes cleanly", () => {
    const showHidden = false;
    expect(cn("px-2 py-1", showHidden && "hidden", "px-4")).toBe("py-1 px-4");
  });
});
