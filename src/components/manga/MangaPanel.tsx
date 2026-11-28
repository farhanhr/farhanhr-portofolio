import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type MangaPanelTone = "paper" | "soft" | "ink" | "crimson";
export type MangaPanelStroke = "hairline" | "panel" | "focus";

export type MangaPanelProps = {
  children: ReactNode;
  tone?: MangaPanelTone;
  stroke?: MangaPanelStroke;
  cornerTone?: boolean;
  bleedHeader?: ReactNode;
  as?: "div" | "section" | "article";
  className?: string;
  "aria-label"?: string;
};

const TONE_CLASSES: Record<MangaPanelTone, string> = {
  paper: "bg-[#FFFFFF] text-[#111113]",
  soft: "bg-[#FAF9F6] text-[#111113]",
  ink: "bg-[#141417] text-[#FFFFFF]",
  crimson: "bg-[#BE123C] text-[#FFFFFF]",
};

const STROKE_CLASSES: Record<MangaPanelStroke, string> = {
  hairline: "border border-[#141417]",
  panel: "border-[1.5px] border-[#141417]",
  focus: "border-2 border-[#141417]",
};

export function MangaPanel({
  children,
  tone = "paper",
  stroke = "panel",
  cornerTone = false,
  bleedHeader,
  as: Component = "div",
  className,
  "aria-label": ariaLabel,
}: MangaPanelProps) {
  const surfaceAttr = tone === "ink" || tone === "crimson" ? tone : undefined;

  return (
    <Component
      aria-label={ariaLabel}
      data-surface={surfaceAttr}
      data-stroke={stroke}
      className={cn(
        "relative rounded-[2px]",
        TONE_CLASSES[tone],
        STROKE_CLASSES[stroke],
        className,
      )}
    >
      {cornerTone && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-24 h-20 manga-corner-tone"
        />
      )}

      {bleedHeader && (
        <div className="relative z-10 -mt-3 mx-3 mb-2 inline-block">{bleedHeader}</div>
      )}

      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}
