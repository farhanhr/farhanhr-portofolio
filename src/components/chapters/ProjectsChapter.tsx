import { PROJECTS, type ProjectItem } from "../../data";
import { useActionVfx } from "../../hooks/useActionVfx";
import { resolvePublicAsset } from "../../lib/asset";
import { cn } from "../../lib/cn";
import { countWord, kanjiCount } from "../../lib/countWords";
import { projectImageSize } from "../../lib/projectImage";
import { planProjectRows } from "../../lib/projectLayout";

export type ProjectsChapterProps = {
  onSelectProject: (project: ProjectItem) => void;
};

function padIndex(value: number) {
  return String(value).padStart(2, "0");
}

function projectNumber(project: ProjectItem) {
  const index = PROJECTS.findIndex((item) => item.slug === project.slug);
  return padIndex(index >= 0 ? index + 1 : project.id);
}

type ProjectPanelProps = {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  size?: "lead" | "standard" | "compact";
  layout?: "vertical" | "horizontal";
  imageAspectClass?: string;
  className?: string;
};

function ProjectPanel({
  project,
  onSelect,
  size = "standard",
  layout = "vertical",
  imageAspectClass = "aspect-[16/9]",
  className,
}: ProjectPanelProps) {
  const imageSize = projectImageSize(project);
  const isLead = size === "lead";
  const isCompact = size === "compact";
  const isHorizontal = layout === "horizontal";

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      aria-label={`Open project details: ${project.title}`}
      className={cn(
        "group flex min-h-[44px] min-w-0 w-full bg-[#FFFFFF] text-left transition-colors hover:bg-[#FAF9F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#BE123C]",
        isHorizontal ? "flex-row items-stretch" : "flex-col",
        className,
      )}
    >
      <span
        className={cn(
          "relative block overflow-hidden bg-[#FAF9F6]",
          isHorizontal
            ? "w-[38%] shrink-0 self-stretch border-r border-[#141417] sm:w-[42%]"
            : cn("border-b border-[#141417]", imageAspectClass),
        )}
      >
        <img
          src={resolvePublicAsset(project.image)}
          alt={`${project.title} project preview`}
          width={imageSize.width}
          height={imageSize.height}
          loading="eager"
          decoding="async"
          className={cn(
            "block w-full object-cover grayscale-[85%] contrast-[1.04] transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0",
            isHorizontal ? "absolute inset-0 h-full" : imageAspectClass,
          )}
        />
        <span className="absolute left-0 top-0 border-b border-r border-[#141417] bg-[#FAF9F6] px-2 py-1 font-mono-meta text-[10px] font-semibold text-[#111113]">
          {projectNumber(project)}
        </span>
      </span>

      <span
        className={cn(
          "flex min-w-0 flex-1 flex-col gap-1.5",
          isHorizontal ? "p-3" : isLead ? "p-4" : "p-3.5",
        )}
      >
        <span className="font-mono-meta text-[10px] font-semibold text-[#BE123C]">
          {project.focusArea.toUpperCase()}
        </span>
        <span
          className={cn(
            "font-display font-bold leading-tight text-[#111113] group-hover:text-[#BE123C]",
            isLead ? "text-lg sm:text-xl" : isCompact ? "text-sm" : "text-base",
          )}
        >
          {project.title}
        </span>
        <span
          className={cn(
            "line-clamp-2 leading-[1.5] text-[#4A4A52]",
            isCompact ? "text-[11px]" : "text-[12px]",
          )}
        >
          {project.summary}
        </span>

        <span
          className={cn("mt-auto flex-wrap gap-1 pt-1.5", isCompact ? "hidden sm:flex" : "flex")}
          aria-hidden="true"
        >
          {project.tools.slice(0, isCompact ? 3 : 4).map((tool) => (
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

export function ProjectsChapter({ onSelectProject }: ProjectsChapterProps) {
  const { triggerVfx } = useActionVfx();

  const handleSelect = (project: ProjectItem) => {
    triggerVfx("focus-burst");
    onSelectProject(project);
  };

  const rows = planProjectRows(PROJECTS);

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex min-w-0 flex-col gap-1 border-b-[1.5px] border-[#141417] pb-2.5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-meta text-[10px] font-semibold tracking-wide text-[#BE123C]">
            {countWord(PROJECTS.length).toUpperCase()} PLATES // {kanjiCount(PROJECTS.length)}作
          </p>
          <h2 className="mt-0.5 font-display text-base font-bold text-[#111113]">Selected works</h2>
        </div>
        <p className="font-jp-marker text-[11px] font-medium text-[#4A4A52]">制作実績</p>
      </div>

      {rows.map((row) => (
        <div key={row.id} className={row.gridClassName}>
          {row.plates.map((plate) => (
            <ProjectPanel
              key={plate.project.slug}
              project={plate.project}
              onSelect={handleSelect}
              size={plate.size}
              layout={plate.layout}
              imageAspectClass={plate.imageAspectClass}
              className={plate.className}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
