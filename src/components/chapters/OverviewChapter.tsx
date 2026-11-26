import { PROJECTS, type ChapterId } from "../../data";
import { resolvePublicAsset } from "../../lib/asset";
import { DiagonalSplitPanel } from "../manga/DiagonalSplitPanel";
import { MangaPanel } from "../manga/MangaPanel";
import { NarrativeCaption } from "../manga/NarrativeCaption";

export type OverviewChapterProps = {
  onNavigateChapter: (chapter: ChapterId) => void;
  onInspectFeaturedProject: (slug: string) => void;
};

const DISCIPLINES = [
  {
    number: "01",
    title: "AI & Machine Learning",
    body: "XGBoost risk models and a neural assessment app, trained on financial and environmental data.",
  },
  {
    number: "02",
    title: "Data Analytics & EWS",
    body: "Geospatial drought warnings, credit scorecards, and Streamlit dashboards for batch scoring and portfolio review.",
  },
  {
    number: "03",
    title: "Software Engineering",
    body: "Go hexagonal APIs, Laravel portals, and React interfaces connected to live data.",
  },
] as const;

const FEATURED_PROJECT = PROJECTS.find((project) => project.featured) ?? PROJECTS[0];

export function OverviewChapter({
  onNavigateChapter,
  onInspectFeaturedProject,
}: OverviewChapterProps) {
  return (
    <div className="flex flex-col gap-3">
      <DiagonalSplitPanel
        slant="forward"
        leftTone="paper"
        rightTone="ink"
        minHeightClass="md:min-h-[238px]"
        leftContent={
          <div className="flex flex-col gap-2.5">
            <p className="font-mono-meta text-[11px] font-semibold text-[#BE123C]">
              PROLOGUE // 序章
            </p>
            <h2 className="max-w-[30ch] font-display text-2xl font-bold leading-tight text-[#111113] sm:text-[28px]">
              AI models, data pipelines, and the software around them.
            </h2>
            <p className="max-w-[46ch] text-[13px] leading-[1.55] text-[#4A4A52]">
              Farhan Husyen Ramadhan works across machine learning, data analytics, and software
              engineering. The projects in this volume run from drought early warning and credit
              risk scoring to production APIs and web portals.
            </p>
            <p className="font-mono-meta text-[10px] font-semibold tracking-wide text-[#4A4A52]">
              STACK // PYTHON · GO · TYPESCRIPT · REACT
            </p>
          </div>
        }
        rightContent={
          <div className="flex h-full flex-col justify-between gap-4 text-left md:text-right">
            <p className="font-jp-marker text-2xl font-medium text-[#D4D4D8]">第01話</p>
            <div>
              <p className="font-mono-meta text-[11px] font-semibold text-[#D4D4D8]">
                FOCUS STRIP // 焦点
              </p>
              <p className="mt-1.5 max-w-[34ch] font-display text-lg font-bold leading-snug text-[#FFFFFF] md:ml-auto">
                Every chapter pairs a model or pipeline with the interface that makes it usable.
              </p>
            </div>
            <p className="max-w-[38ch] text-xs leading-[1.55] text-[#D4D4D8] md:ml-auto">
              Browse the selected works, the stack behind them, and the direct channels at the end
              of the volume.
            </p>
          </div>
        }
      />

      <div className="grid gap-2.5 lg:grid-cols-[5fr_7fr]">
        <MangaPanel as="section" aria-label="Core disciplines" className="p-4">
          <div className="flex items-center justify-between gap-2 border-b border-[#141417] pb-2">
            <h2 className="font-display text-base font-bold text-[#111113]">
              Disciplines
            </h2>
            <span className="font-jp-marker text-[11px] font-medium text-[#4A4A52]">領域</span>
          </div>

          <ol className="mt-1 divide-y divide-[#141417]">
            {DISCIPLINES.map((discipline) => (
              <li key={discipline.number} className="py-2.5 first:pt-2 last:pb-0">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono-meta text-[10px] font-semibold text-[#BE123C]">
                    {discipline.number}
                  </span>
                  <h3 className="font-display text-sm font-bold leading-tight text-[#111113]">
                    {discipline.title}
                  </h3>
                </div>
                <p className="mt-1 text-[12px] leading-[1.5] text-[#4A4A52]">
                  {discipline.body}
                </p>
              </li>
            ))}
          </ol>
        </MangaPanel>

        <MangaPanel
          as="section"
          aria-label={`Featured project: ${FEATURED_PROJECT.title}`}
          stroke="focus"
          className="flex flex-col overflow-hidden"
        >
          <button
            type="button"
            onClick={() => onInspectFeaturedProject(FEATURED_PROJECT.slug)}
            aria-label={`Inspect featured project: ${FEATURED_PROJECT.title}`}
            className="group relative block w-full overflow-hidden border-b-[1.5px] border-[#141417] bg-[#FAF9F6] text-left"
          >
            <img
              src={resolvePublicAsset(FEATURED_PROJECT.image)}
              alt={`${FEATURED_PROJECT.title} dashboard preview`}
              width={1126}
              height={608}
              loading="lazy"
              className="block aspect-[16/9] w-full object-cover grayscale-[85%] contrast-[1.04] transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0"
            />
            <span className="absolute left-0 top-0 border-b border-r border-[#141417] bg-[#BE123C] px-2 py-1 font-mono-meta text-[10px] font-semibold text-[#FFFFFF]">
              FEATURED // 注目
            </span>
          </button>

          <div className="flex flex-1 flex-col gap-2.5 p-4">
            <p className="font-mono-meta text-[10px] font-semibold text-[#BE123C]">
              {FEATURED_PROJECT.focusArea.toUpperCase()}
            </p>
            <h2 className="font-display text-lg font-bold leading-tight text-[#111113] sm:text-xl">
              {FEATURED_PROJECT.title}
            </h2>
            <p className="text-[13px] leading-[1.55] text-[#4A4A52]">
              {FEATURED_PROJECT.summary}
            </p>

            <ul className="flex flex-wrap gap-1.5" aria-label="Featured project stack">
              {FEATURED_PROJECT.tools.map((tool) => (
                <li
                  key={tool}
                  className="border border-[#141417] bg-[#FAF9F6] px-1.5 py-0.5 font-mono-meta text-[10px] font-medium text-[#111113]"
                >
                  {tool}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigateChapter("projects")}
                className="inline-flex min-h-[44px] items-center justify-center border border-[#141417] bg-[#141417] px-3.5 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:border-[#BE123C] hover:bg-[#BE123C]"
              >
                Open Ch. 02: Selected Works
              </button>
              <button
                type="button"
                onClick={() => onInspectFeaturedProject(FEATURED_PROJECT.slug)}
                className="inline-flex min-h-[44px] items-center justify-center border border-[#141417] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#111113] transition-colors hover:bg-[#FAF9F6]"
              >
                Inspect project plate
              </button>
            </div>
          </div>
        </MangaPanel>
      </div>

      <div className="flex flex-col gap-2.5 border-t-[1.5px] border-[#141417] pt-3 sm:flex-row sm:items-center">
        <NarrativeCaption tag="EDITOR'S NOTE" accentRule className="flex-1">
          Ch. 02 collects the full project plates, category filters, and verified links for each
          system.
        </NarrativeCaption>
        <button
          type="button"
          onClick={() => onNavigateChapter("projects")}
          className="inline-flex min-h-[44px] items-center justify-center border border-[#141417] bg-[#FFFFFF] px-3.5 py-2 font-mono-meta text-[11px] font-semibold text-[#111113] transition-colors hover:border-[#BE123C] hover:text-[#BE123C]"
        >
          Next: Ch. 02 Projects
        </button>
      </div>
    </div>
  );
}
