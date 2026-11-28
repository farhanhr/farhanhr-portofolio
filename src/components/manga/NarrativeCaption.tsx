import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type NarrativeCaptionProps = {
  children: ReactNode;
  variant?: "narration" | "dialogue";
  tag?: string;
  accentRule?: boolean;
  className?: string;
};

export function NarrativeCaption({
  children,
  variant = "narration",
  tag,
  accentRule = false,
  className,
}: NarrativeCaptionProps) {
  if (variant === "dialogue") {
    return (
      <div
        className={cn(
          "relative bg-[#FFFFFF] text-[#111113] border-[1.5px] border-[#141417] rounded-[2px] px-4 py-3.5",
          className,
        )}
      >
        <svg
          width="14"
          height="10"
          viewBox="0 0 14 10"
          aria-hidden="true"
          className="absolute -bottom-[10px] left-6 block"
        >
          <polygon points="0,0 14,0 4,10" fill="#FFFFFF" />
          <polyline
            points="0,0 4,9.2 13.5,0"
            fill="none"
            stroke="#141417"
            strokeWidth="1.5"
          />
        </svg>

        {tag && (
          <p className="font-mono-meta text-[11px] font-semibold text-[#BE123C] mb-1">
            {tag}
          </p>
        )}
        <div className="text-sm leading-[1.55] text-[#111113]">{children}</div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "bg-[#FFFFFF] text-[#111113] border border-[#141417] rounded-[2px] px-3.5 py-2.5",
        accentRule && "border-l-[3px] border-l-[#BE123C]",
        className,
      )}
    >
      {tag && (
        <p className="font-mono-meta text-[11px] font-semibold text-[#4A4A52] mb-1">
          {tag}
        </p>
      )}
      <div className="text-[13px] leading-[1.55] text-[#111113]">{children}</div>
    </div>
  );
}
