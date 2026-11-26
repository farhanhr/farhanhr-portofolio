import { useMemo, useState } from "react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "../../data";
import { useActionVfx } from "../../hooks/useActionVfx";
import { resolvePublicAsset } from "../../lib/asset";
import { cn } from "../../lib/cn";
import { MangaPanel } from "../manga/MangaPanel";

export type ProjectFilter = "all" | ProjectCategory;

export type ProjectsChapterProps = {
  onSelectProject: (project: ProjectItem) => void;
  initialFilter?: ProjectFilter;
};

const PAGE_SIZE = 4;

const FILTERS: readonly { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai-ml", label: "AI & ML" },
  { id: "data", label: "Data" },
  { id: "engineering", label: "Engineering" },
] as const;

const IMAGE_SIZES: Record<string, { width: number; height: number }> = {
  "terralitik-java-drought-ews": { width: 1126, height: 608 },
  "behavioral-risk-analysis": { width: 1849, height: 943 },
  "fixu-depression-detection": { width: 1920, height: 1080 },
  "ecommerce-analytics-dashboard": { width: 1538, height: 933 },
  "lending-club-risk-analyst": { width: 1189, height: 590 },
  "not-medyum-rest-api": { width: 886, height: 387 },
  "to-be-profesional-center": { width: 391, height: 217 },
};

function padIndex(value: number) {
  return String(value).padStart(2, "0");
}

function projectNumber(project: ProjectItem) {
  const index = PROJECTS.findIndex((item) => item.slug === project.slug);
  return padIndex(index >= 0 ? index + 1 : project.id);
}

function spreadClass(count: number) {
  if (count >= 4) {
    return "grid gap-2.5 lg:grid-cols-[7fr_5fr]";
  }
  if (count === 3) {
    return "grid gap-2.5 lg:grid-cols-[5fr_7fr]";
  }
  if (count === 2) {
    return "grid gap-2.5 sm:grid-cols-2";
  }
  return "grid gap-2.5";
}

type ProjectPanelProps = {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  lead?: boolean;
  className?: string;
};

function ProjectPanel({ project, onSelect, lead = false, className }: ProjectPanelProps) {
  const size = IMAGE_SIZES[project.slug] ?? { width: 1600, height: 900 };

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      aria-label={`Open project details: ${project.title}`}
      className={cn(
        "group flex w-full flex-col overflow-hidden rounded-[2px] border-[1.5px] border-[#141417] bg-[#FFFFFF] text-left transition-colors hover:border-[#BE123C] focus-visible:border-[#BE123C]",
        className,
      )}
    >
      <span className="relative block overflow-hidden border-b border-[#141417] bg-[#FAF9F6]">
        <img
          src={resolvePublicAsset(project.image)}
          alt={`${project.title} project preview`}
          width={size.width}
          height={size.height}
          loading="lazy"
          className={cn(
            "block w-full object-cover grayscale-[85%] contrast-[1.04] transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0",
            lead ? "aspect-[16/9]" : "aspect-[16/8]",
          )}
        />
        <span className="absolute left-0 top-0 border-b border-r border-[#141417] bg-[#FAF9F6] px-2 py-1 font-mono-meta text-[10px] font-semibold text-[#111113]">
          {projectNumber(project)}
        </span>
        <span className="absolute right-0 top-0 bg-[#141417] px-2 py-1 font-mono-meta text-[10px] font-semibold text-[#FFFFFF]">
          {project.categoryLabel}
        </span>
      </span>

      <span className={cn("flex flex-1 flex-col gap-1.5", lead ? "p-4" : "p-3")}>
        <span className="font-mono-meta text-[10px] font-semibold text-[#BE123C]">
          {project.focusArea.toUpperCase()}
        </span>
        <span
          className={cn(
            "font-display font-bold leading-tight text-[#111113]",
            lead ? "text-lg sm:text-xl" : "text-sm",
          )}
        >
          {project.title}
        </span>
        <span
          className={cn(
            "leading-[1.5] text-[#4A4A52]",
            lead ? "text-[13px]" : "line-clamp-2 text-[11px]",
          )}
        >
          {project.summary}
        </span>

        <span className="mt-auto flex flex-wrap gap-1 pt-1.5" aria-hidden="true">
          {project.tools.slice(0, 4).map((tool) => (
            <span
              key={tool}
              className="border border-[#141417] px-1.5 py-0.5 font-mono-meta text-[9px] font-medium text-[#111113]"
            >
              {tool}
            </span>
          ))}
        </span>

        <span className="pt-1 font-mono-meta text-[10px] font-semibold tracking-wide text-[#4A4A52] group-hover:text-[#BE123C]">
          OPEN PLATE
        </span>
      </span>
    </button>
  );
}

export function ProjectsChapter({
  onSelectProject,
  initialFilter = "all",
}: ProjectsChapterProps) {
  const [filter, setFilter] = useState<ProjectFilter>(initialFilter);
  const [page, setPage] = useState(1);
  const { triggerVfx } = useActionVfx();

  const filteredProjects = useMemo(
    () => (filter === "all" ? PROJECTS : PROJECTS.filter((project) => project.category === filter)),
    [filter],
  );

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageProjects = filteredProjects.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleFilterChange = (nextFilter: ProjectFilter) => {
    setFilter(nextFilter);
    setPage(1);
  };

  const handleSelect = (project: ProjectItem) => {
    triggerVfx("focus-burst");
    onSelectProject(project);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-end justify-between gap-2">
        <h2 className="font-display text-base font-bold text-[#111113]">Selected works</h2>
        <span className="font-jp-marker text-[11px] font-medium text-[#4A4A52]">制作実績</span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#141417] pb-2.5">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects by category">
          {FILTERS.map((option) => {
            const count =
              option.id === "all"
                ? PROJECTS.length
                : PROJECTS.filter((project) => project.category === option.id).length;
            const isActive = filter === option.id;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleFilterChange(option.id)}
                aria-pressed={isActive}
                className={cn(
                  "inline-flex min-h-[44px] items-center justify-center border px-3 py-2 font-mono-meta text-[11px] font-semibold transition-colors",
                  isActive
                    ? "border-[#141417] bg-[#141417] text-[#FFFFFF]"
                    : "border-[#141417] bg-[#FFFFFF] text-[#111113] hover:border-[#BE123C] hover:text-[#BE123C]",
                )}
              >
                {option.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPage(Math.max(1, safePage - 1))}
            disabled={safePage <= 1}
            aria-label="Previous project spread"
            className="inline-flex h-11 w-11 items-center justify-center border border-[#141417] bg-[#FFFFFF] text-[#111113] transition-colors hover:bg-[#141417] hover:text-[#FFFFFF] disabled:cursor-not-allowed disabled:bg-[#FAF9F6] disabled:text-[#4A4A52] disabled:opacity-45"
          >
            <i className="ri-arrow-left-s-line text-base" aria-hidden="true" />
          </button>
          <span className="min-w-[92px] text-center font-mono-meta text-[10px] font-semibold text-[#4A4A52]">
            SPREAD {padIndex(safePage)} / {padIndex(totalPages)}
          </span>
          <button
            type="button"
            onClick={() => setPage(Math.min(totalPages, safePage + 1))}
            disabled={safePage >= totalPages}
            aria-label="Next project spread"
            className="inline-flex h-11 w-11 items-center justify-center border border-[#141417] bg-[#FFFFFF] text-[#111113] transition-colors hover:bg-[#141417] hover:text-[#FFFFFF] disabled:cursor-not-allowed disabled:bg-[#FAF9F6] disabled:text-[#4A4A52] disabled:opacity-45"
          >
            <i className="ri-arrow-right-s-line text-base" aria-hidden="true" />
          </button>
        </div>
      </div>

      {pageProjects.length === 0 ? (
        <MangaPanel as="section" aria-label="Empty project spread" className="p-5">
          <p className="font-display text-base font-bold text-[#111113]">
            No projects in this category.
          </p>
          <p className="mt-1 text-sm text-[#4A4A52]">
            Choose another filter to see the selected works.
          </p>
        </MangaPanel>
      ) : (
        <div className={spreadClass(pageProjects.length)}>
          {pageProjects.map((project, index) => (
            <ProjectPanel
              key={project.slug}
              project={project}
              onSelect={handleSelect}
              lead={index === 0}
              className={
                pageProjects.length === 4 && index === 0
                  ? "lg:row-span-3"
                  : pageProjects.length === 3 && index === 0
                    ? "lg:row-span-2"
                    : undefined
              }
            />
          ))}
        </div>
      )}

      <p className="font-mono-meta text-[10px] font-semibold text-[#4A4A52]">
        {filteredProjects.length} projects in this view. Panel numbers follow the full volume order.
      </p>
    </div>
  );
}
