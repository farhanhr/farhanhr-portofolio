import type { ProjectItem } from "../data";

export const FALLBACK_IMAGE_SIZE = { width: 1600, height: 900 } as const;

export function projectImageSize(project: ProjectItem): { width: number; height: number } {
  const width = project.imageWidth;
  const height = project.imageHeight;

  if (typeof width === "number" && typeof height === "number" && width > 0 && height > 0) {
    return { width, height };
  }

  return FALLBACK_IMAGE_SIZE;
}
