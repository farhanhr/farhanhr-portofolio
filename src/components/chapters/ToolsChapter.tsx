import { TOOLS } from "../../data";
import { capitalizeFirst, countWord } from "../../lib/countWords";
import { MangaPanel } from "../manga/MangaPanel";
import { ToolIcon } from "./ToolIcon";

export type ToolsChapterProps = Record<string, never>;

export function ToolsChapter() {
  return (
    <MangaPanel as="section" aria-label="Tool stack" stroke="focus" className="min-w-0 overflow-hidden">
      <div className="grid gap-px bg-[#141417] lg:grid-cols-[3fr_9fr]">
        <div className="flex flex-col justify-between gap-5 bg-[#141417] p-4 text-[#FFFFFF] sm:p-5">
          <div>
            <p className="font-mono-meta text-[10px] font-semibold tracking-wide text-[#D4D4D8]">
              TOOL INDEX // 道具
            </p>
            <h2 className="mt-1.5 max-w-[18ch] font-display text-xl font-bold leading-tight text-[#FFFFFF]">
              {capitalizeFirst(countWord(TOOLS.length))} tools from the project stack.
            </h2>
            <p className="mt-2 max-w-[28ch] text-xs leading-[1.55] text-[#D4D4D8]">
              The languages, libraries, and platforms behind every plate.
            </p>
          </div>
          <div className="flex items-end justify-between gap-3">
            <span className="font-display text-5xl font-bold leading-none text-[#FFFFFF]">
              {TOOLS.length}
            </span>
            <span className="font-jp-marker text-2xl font-medium text-[#FFFFFF]">第03話</span>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-px bg-[#141417] sm:grid-cols-3">
          {TOOLS.map((tool, index) => (
            <li key={tool.id} className="group bg-[#FFFFFF] transition-colors hover:bg-[#FAF9F6]">
              <div className="flex min-h-[64px] items-center gap-2.5 p-3">
                <ToolIcon
                  iconKey={tool.iconKey}
                  hoverColor={tool.hoverColor}
                  invertWellOnHover={tool.invertWellOnHover}
                />
                <span className="min-w-0 flex-1 truncate font-mono-meta text-[11px] font-semibold text-[#111113]">
                  {tool.name}
                </span>
                <span className="font-mono-meta text-[9px] font-semibold text-[#4A4A52]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </MangaPanel>
  );
}
