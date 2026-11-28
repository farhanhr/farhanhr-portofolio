import { CHAPTERS, PROJECTS, TOOLS } from "../../data";
import { DiagonalSplitPanel } from "../manga/DiagonalSplitPanel";
import { MangaPanel } from "../manga/MangaPanel";
import { ToolIcon } from "./ToolIcon";

export type OverviewChapterProps = Record<string, never>;

const TWO_DIGITS = (value: number) => String(value).padStart(2, "0");

const VOLUME_LINE = `VOL. 01 // ${TWO_DIGITS(CHAPTERS.length)} CHAPTERS · ${TWO_DIGITS(
  PROJECTS.length,
)} PROJECTS · ${TWO_DIGITS(TOOLS.length)} TOOLS`;

const DATA_STACK_NAMES = ["Python", "SQL", "Pandas", "XGBoost", "Streamlit", "Power BI"] as const;

const DATA_STACK = TOOLS.filter((tool) =>
  (DATA_STACK_NAMES as readonly string[]).includes(tool.name),
);

export function OverviewChapter() {
  return (
    <div className="flex min-w-0 flex-col gap-3">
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
              Data analytics, machine learning, and the decisions they support.
            </h2>
            <p className="max-w-[46ch] text-[13px] leading-[1.55] text-[#4A4A52]">
              Farhan Husyen Ramadhan works across data analytics, data science, and machine
              learning. The projects in this volume move from drought early warning and credit risk
              scoring to product analytics and assessment tools.
            </p>
            <p className="font-mono-meta text-[10px] font-semibold tracking-wide text-[#4A4A52]">
              {VOLUME_LINE}
            </p>
          </div>
        }
        rightContent={
          <div className="flex h-full flex-col justify-between gap-4 text-left md:text-right">
            <p className="font-jp-marker text-2xl font-medium text-[#D4D4D8]">第01話</p>
            <div>
              <p className="font-mono-meta text-[11px] font-semibold text-[#D4D4D8]">
                FOCUS // 焦点
              </p>
              <p className="mt-1.5 max-w-[32ch] font-display text-lg font-bold leading-snug text-[#FFFFFF] md:ml-auto">
                From raw data to a model someone can act on.
              </p>
            </div>
            <p className="max-w-[38ch] text-xs leading-[1.55] text-[#D4D4D8] md:ml-auto">
              Each plate pairs a dataset, a model, and the interface that makes the result legible.
            </p>
          </div>
        }
      />

      <MangaPanel as="section" aria-label="Data stack" tone="soft" className="overflow-hidden">
        <div className="flex flex-col gap-2.5 p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono-meta text-[10px] font-semibold tracking-wide text-[#4A4A52]">
            DATA STACK // 分析基盤
          </p>
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {DATA_STACK.map((tool) => (
              <li key={tool.id} className="group flex items-center gap-2">
                <ToolIcon
                  iconKey={tool.iconKey}
                  hoverColor={tool.hoverColor}
                  invertWellOnHover={tool.invertWellOnHover}
                  className="h-7 w-7"
                />
                <span className="font-mono-meta text-[11px] font-semibold text-[#111113]">
                  {tool.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </MangaPanel>
    </div>
  );
}
