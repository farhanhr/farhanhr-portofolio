import type { ProjectItem } from "../data";

export type ProjectPlateSize = "lead" | "standard" | "compact";
export type ProjectPlateLayout = "vertical" | "horizontal";
export type ProjectRowKind = "pair" | "feature" | "single";

export type ProjectPlateSlot = {
  project: ProjectItem;
  size: ProjectPlateSize;
  layout: ProjectPlateLayout;
  imageAspectClass?: string;
  className: string;
};

export type ProjectRow = {
  id: string;
  kind: ProjectRowKind;
  gridClassName: string;
  plates: ProjectPlateSlot[];
};

const PAIR_GRID = "relative grid min-w-0 gap-px border-[1.5px] border-[#141417] bg-[#141417] md:grid-cols-2 md:gap-0";
const FEATURE_GRID = "relative grid min-w-0 gap-[1.5px] border-[1.5px] border-[#141417] bg-[#141417] md:grid-cols-12";
const SINGLE_GRID = "relative grid min-w-0 gap-px border-[1.5px] border-[#141417] bg-[#141417] md:grid-cols-1";

const PAIR_CUTS = [
  { first: "komawari-cut-right-forward", second: "komawari-cut-left-forward" },
  { first: "komawari-cut-right-reverse", second: "komawari-cut-left-reverse" },
] as const;

function pairRow(projects: readonly ProjectItem[], pairIndex: number, rowIndex: number): ProjectRow {
  const cuts = PAIR_CUTS[pairIndex % PAIR_CUTS.length];

  return {
    id: `row-${rowIndex}-pair`,
    kind: "pair",
    gridClassName: PAIR_GRID,
    plates: [
      { project: projects[0], size: "lead", layout: "vertical", className: cuts.first },
      { project: projects[1], size: "lead", layout: "vertical", className: cuts.second },
    ],
  };
}

function featureRow(projects: readonly ProjectItem[], rowIndex: number): ProjectRow {
  return {
    id: `row-${rowIndex}-feature`,
    kind: "feature",
    gridClassName: FEATURE_GRID,
    plates: [
      {
        project: projects[0],
        size: "standard",
        layout: "vertical",
        imageAspectClass: "md:aspect-[16/10]",
        className: "komawari-cut-right-forward md:col-span-5 md:row-span-2",
      },
      {
        project: projects[1],
        size: "compact",
        layout: "horizontal",
        className: "md:col-span-7",
      },
      {
        project: projects[2],
        size: "compact",
        layout: "horizontal",
        className: "md:col-span-7",
      },
    ],
  };
}

function singleRow(project: ProjectItem, rowIndex: number): ProjectRow {
  return {
    id: `row-${rowIndex}-single`,
    kind: "single",
    gridClassName: SINGLE_GRID,
    plates: [
      {
        project,
        size: "standard",
        layout: "horizontal",
        className: "md:min-h-[136px]",
      },
    ],
  };
}

export function planProjectRows(projects: readonly ProjectItem[]): ProjectRow[] {
  if (projects.length === 0) {
    return [];
  }

  if (projects.length === 1) {
    return [singleRow(projects[0], 0)];
  }

  // Opening pair, then one three-plate feature block, then alternating pairs.
  // A leftover plate becomes a full-width row so no grid cell stays empty.
  const rows: ProjectRow[] = [];
  let cursor = 0;
  let pairIndex = 0;
  let rowIndex = 0;

  rows.push(pairRow(projects.slice(0, 2), pairIndex, rowIndex));
  cursor = 2;
  pairIndex += 1;
  rowIndex += 1;

  const remainingAfterPair = projects.length - cursor;

  if (remainingAfterPair >= 3) {
    rows.push(featureRow(projects.slice(cursor, cursor + 3), rowIndex));
    cursor += 3;
    rowIndex += 1;
  }

  while (projects.length - cursor >= 2) {
    rows.push(pairRow(projects.slice(cursor, cursor + 2), pairIndex, rowIndex));
    cursor += 2;
    pairIndex += 1;
    rowIndex += 1;
  }

  if (projects.length - cursor === 1) {
    rows.push(singleRow(projects[cursor], rowIndex));
  }

  return rows;
}
