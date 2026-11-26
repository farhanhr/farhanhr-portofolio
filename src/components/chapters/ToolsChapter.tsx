import {
  TOOLS,
  TOOL_GROUPS,
  type ChapterId,
  type ToolGroupId,
  type ToolItem,
} from "../../data";
import { MangaPanel } from "../manga/MangaPanel";
import { ToolIcon } from "./ToolIcon";

export type ToolsChapterProps = {
  onNavigateChapter: (chapter: ChapterId) => void;
};

function groupMeta(groupId: ToolGroupId) {
  return TOOL_GROUPS.find((group) => group.id === groupId) ?? TOOL_GROUPS[0];
}

function toolsInGroup(groupId: ToolGroupId) {
  return TOOLS.filter((tool) => tool.group === groupId);
}

function GroupHeader({ groupId, index }: { groupId: ToolGroupId; index: string }) {
  const group = groupMeta(groupId);

  return (
    <div className="flex items-start justify-between gap-3 border-b border-[#141417] pb-2">
      <div className="min-w-0">
        <h2 className="font-display text-base font-bold leading-tight text-[#111113]">
          {group.label}
        </h2>
        <p className="mt-0.5 text-[11px] leading-snug text-[#4A4A52]">{group.caption}</p>
      </div>
      <span className="font-mono-meta text-[10px] font-semibold text-[#4A4A52]">{index}</span>
    </div>
  );
}

function ToolRow({ tool }: { tool: ToolItem }) {
  return (
    <li className="group flex min-w-0 items-center gap-2.5 py-1.5">
      <ToolIcon
        iconKey={tool.iconKey}
        hoverColor={tool.hoverColor}
        invertWellOnHover={tool.invertWellOnHover}
      />
      <span className="min-w-0 truncate font-mono-meta text-[11px] font-semibold text-[#111113]">
        {tool.name}
      </span>
    </li>
  );
}

export function ToolsChapter({ onNavigateChapter }: ToolsChapterProps) {
  const aiTools = toolsInGroup("ai-data");
  const backendTools = toolsInGroup("backend");
  const frontendTools = toolsInGroup("frontend-workflow");

  return (
    <div className="flex flex-col gap-2.5">
      <MangaPanel
        as="section"
        aria-label="AI, ML and Data Science tools"
        stroke="focus"
        className="p-4"
      >
        <GroupHeader groupId="ai-data" index="01" />
        <ul className="mt-2 grid grid-cols-2 gap-x-3 sm:grid-cols-4">
          {aiTools.map((tool) => (
            <ToolRow key={tool.id} tool={tool} />
          ))}
        </ul>
      </MangaPanel>

      <div className="grid gap-2.5 lg:grid-cols-[3fr_2fr]">
        <MangaPanel as="section" aria-label="Backend and systems tools" className="p-4">
          <GroupHeader groupId="backend" index="02" />
          <ul className="mt-2 grid grid-cols-2 gap-x-3">
            {backendTools.map((tool) => (
              <ToolRow key={tool.id} tool={tool} />
            ))}
          </ul>
        </MangaPanel>

        <MangaPanel as="section" aria-label="Frontend and workflow tools" tone="soft" className="p-4">
          <GroupHeader groupId="frontend-workflow" index="03" />
          <ul className="mt-1 flex flex-col divide-y divide-[#141417]">
            {frontendTools.map((tool) => (
              <ToolRow key={tool.id} tool={tool} />
            ))}
          </ul>
        </MangaPanel>
      </div>

      <div className="flex flex-col gap-2.5 border-t-[1.5px] border-[#141417] pt-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[54ch] text-[12px] leading-[1.55] text-[#4A4A52]">
          No proficiency scores. These are the tools used in the projects shown in Ch. 02.
        </p>
        <button
          type="button"
          onClick={() => onNavigateChapter("projects")}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center border border-[#141417] bg-[#141417] px-3.5 py-2 font-mono-meta text-[11px] font-semibold text-[#FFFFFF] transition-colors hover:border-[#BE123C] hover:bg-[#BE123C]"
        >
          See the work: Ch. 02 Projects
        </button>
      </div>
    </div>
  );
}
