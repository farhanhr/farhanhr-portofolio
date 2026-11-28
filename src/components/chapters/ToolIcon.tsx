import type { CSSProperties } from "react";
import {
  SiGit,
  SiGithub,
  SiGo,
  SiJavascript,
  SiLaravel,
  SiNodedotjs,
  SiPandas,
  SiPhp,
  SiPython,
  SiReact,
  SiStreamlit,
  SiTailwindcss,
  SiTypescript,
} from "@icons-pack/react-simple-icons";
import type { ToolIconKey } from "../../data";
import { cn } from "../../lib/cn";

export type ToolIconProps = {
  iconKey: ToolIconKey;
  hoverColor: string;
  invertWellOnHover?: boolean;
  isHovered?: boolean;
  className?: string;
};

const SIMPLE_ICONS: Partial<Record<ToolIconKey, typeof SiPython>> = {
  python: SiPython,
  pandas: SiPandas,
  streamlit: SiStreamlit,
  go: SiGo,
  typescript: SiTypescript,
  javascript: SiJavascript,
  nodejs: SiNodedotjs,
  php: SiPhp,
  laravel: SiLaravel,
  react: SiReact,
  tailwindcss: SiTailwindcss,
  git: SiGit,
  github: SiGithub,
};

const REMIX_ICONS: Partial<Record<ToolIconKey, string>> = {
  sql: "ri-database-2-line",
  excel: "ri-file-excel-2-line",
  powerbi: "ri-bar-chart-box-line",
  xgboost: "ri-node-tree",
  matplotlib: "ri-line-chart-line",
};

export function ToolIcon({
  iconKey,
  hoverColor,
  invertWellOnHover = false,
  isHovered = false,
  className,
}: ToolIconProps) {
  const SimpleIcon = SIMPLE_ICONS[iconKey];
  const remixIcon = REMIX_ICONS[iconKey];

  return (
    <span
      data-testid={`tool-icon-${iconKey}`}
      data-hover-color={hoverColor}
      data-invert-well={invertWellOnHover ? "true" : undefined}
      data-hovered={isHovered ? "true" : undefined}
      style={{ "--tool-hover-color": hoverColor } as CSSProperties}
      className={cn(
        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-[#141417] bg-[#FFFFFF] text-[#111113] transition-colors duration-200",
        "group-hover:text-[var(--tool-hover-color)] group-focus-within:text-[var(--tool-hover-color)]",
        invertWellOnHover &&
          "group-hover:bg-[#141417] group-focus-within:bg-[#141417]",
        isHovered && "text-[var(--tool-hover-color)]",
        isHovered && invertWellOnHover && "bg-[#141417]",
        className,
      )}
      aria-hidden="true"
    >
      {SimpleIcon ? (
        <SimpleIcon color="currentColor" size={18} title="" aria-hidden="true" />
      ) : (
        <i className={cn(remixIcon, "text-base leading-none")} aria-hidden="true" />
      )}
    </span>
  );
}
