import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type DiagonalSlant = "forward" | "reverse";

export type DiagonalSplitPanelProps = {
  leftContent: ReactNode;
  rightContent: ReactNode;
  slant?: DiagonalSlant;
  leftTone?: "paper" | "soft";
  rightTone?: "ink" | "paper" | "crimson";
  className?: string;
  minHeightClass?: string;
};

const LEFT_TONE_CLASSES: Record<NonNullable<DiagonalSplitPanelProps["leftTone"]>, string> = {
  paper: "bg-[#FFFFFF] text-[#111113]",
  soft: "bg-[#FAF9F6] text-[#111113]",
};

const RIGHT_TONE_CLASSES: Record<NonNullable<DiagonalSplitPanelProps["rightTone"]>, string> = {
  ink: "bg-[#141417] text-[#FFFFFF]",
  paper: "bg-[#FFFFFF] text-[#111113]",
  crimson: "bg-[#BE123C] text-[#FFFFFF]",
};

export function DiagonalSplitPanel({
  leftContent,
  rightContent,
  slant = "forward",
  leftTone = "paper",
  rightTone = "ink",
  className,
  minHeightClass = "md:min-h-[250px]",
}: DiagonalSplitPanelProps) {
  const isForward = slant === "forward";
  const leftPolygonPoints = isForward ? "0,0 55.5,0 43.5,100 0,100" : "0,0 43.5,0 55.5,100 0,100";
  const rightPolygonPoints = isForward
    ? "57.5,0 100,0 100,100 45.5,100"
    : "45.5,0 100,0 100,100 57.5,100";

  const leftSeamCoords = isForward
    ? { x1: 55.5, y1: 0, x2: 43.5, y2: 100 }
    : { x1: 43.5, y1: 0, x2: 55.5, y2: 100 };

  const rightSeamCoords = isForward
    ? { x1: 57.5, y1: 0, x2: 45.5, y2: 100 }
    : { x1: 45.5, y1: 0, x2: 57.5, y2: 100 };

  const rightSurface = rightTone === "ink" || rightTone === "crimson" ? rightTone : undefined;

  return (
    <div
      data-slant={slant}
      className={cn(
        "relative grid min-w-0 max-w-full grid-cols-1 gap-2.5 md:gap-0",
        minHeightClass,
        className,
      )}
    >
      <div
        className={cn(
          "relative min-w-0 md:col-start-1 md:row-start-1 w-full h-full border-[1.5px] border-[#141417] md:border-0 rounded-[2px] md:rounded-none",
          LEFT_TONE_CLASSES[leftTone],
          isForward ? "manga-clip-forward-left" : "manga-clip-reverse-left",
        )}
      >
        <div className="min-w-0 p-4 sm:p-5 md:pr-[58%] h-full flex flex-col justify-between">
          {leftContent}
        </div>
      </div>

      <div
        data-surface={rightSurface}
        className={cn(
          "relative min-w-0 md:col-start-1 md:row-start-1 w-full h-full border-[1.5px] border-[#141417] md:border-0 rounded-[2px] md:rounded-none",
          RIGHT_TONE_CLASSES[rightTone],
          isForward ? "manga-clip-forward-right" : "manga-clip-reverse-right",
        )}
      >
        <div className="min-w-0 p-4 sm:p-5 md:pl-[58%] h-full flex flex-col justify-between">
          {rightContent}
        </div>
      </div>

      {/* Desktop SVG seam overlay preserves crisp 1.5px angled strokes without clipping */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        data-testid="diagonal-seam-svg"
        className="pointer-events-none hidden md:block absolute inset-0 w-full h-full overflow-visible z-20"
      >
        <polygon
          points={leftPolygonPoints}
          fill="none"
          stroke="#141417"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <polygon
          points={rightPolygonPoints}
          fill="none"
          stroke="#141417"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1={leftSeamCoords.x1}
          y1={leftSeamCoords.y1}
          x2={leftSeamCoords.x2}
          y2={leftSeamCoords.y2}
          stroke="#141417"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1={rightSeamCoords.x1}
          y1={rightSeamCoords.y1}
          x2={rightSeamCoords.x2}
          y2={rightSeamCoords.y2}
          stroke="#141417"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
