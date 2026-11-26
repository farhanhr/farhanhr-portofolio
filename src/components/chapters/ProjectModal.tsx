import { useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { MotionConfig, motion } from "motion/react";
import type { ProjectItem } from "../../data";
import { resolvePublicAsset } from "../../lib/asset";

export type ProjectModalProps = {
  project: ProjectItem | null;
  onClose: () => void;
  onStepProject?: (direction: 1 | -1) => void;
};

const IMAGE_SIZES: Record<string, { width: number; height: number }> = {
  "terralitik-java-drought-ews": { width: 1126, height: 608 },
  "behavioral-risk-analysis": { width: 1849, height: 943 },
  "fixu-depression-detection": { width: 1920, height: 1080 },
  "ecommerce-analytics-dashboard": { width: 1538, height: 933 },
  "lending-club-risk-analyst": { width: 1189, height: 590 },
  "not-medyum-rest-api": { width: 886, height: 387 },
  "to-be-profesional-center": { width: 391, height: 217 },
};

export function ProjectModal({ project, onClose, onStepProject }: ProjectModalProps) {
  const triggerRef = useRef<HTMLElement | null>(null);
  const size = project
    ? (IMAGE_SIZES[project.slug] ?? { width: 1600, height: 900 })
    : { width: 1600, height: 900 };
  const hasWebLink = Boolean(project?.webLink?.trim());
  const hasCodeLink = Boolean(project?.codeLink?.trim());

  return (
    <MotionConfig reducedMotion="user">
      <Dialog.Root
        open={Boolean(project)}
        onOpenChange={(open) => {
          if (!open) {
            onClose();
          }
        }}
      >
        {project && (
          <Dialog.Portal>
            <Dialog.Overlay asChild>
              <motion.div
                className="fixed inset-0 z-50 bg-[rgba(20,20,23,0.72)]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
            </Dialog.Overlay>

            <Dialog.Content
              asChild
              onOpenAutoFocus={() => {
                if (document.activeElement instanceof HTMLElement) {
                  triggerRef.current = document.activeElement;
                }
              }}
              onCloseAutoFocus={(event) => {
                if (triggerRef.current) {
                  event.preventDefault();
                  triggerRef.current.focus();
                }
              }}
            >
              <motion.div
                className="fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[calc(100vw-1.5rem)] max-w-4xl overflow-y-auto rounded-[2px] border-2 border-[#141417] bg-[#FAF9F6] text-[#111113] shadow-[0_24px_64px_rgba(0,0,0,0.45)] focus:outline-none"
                style={{ x: "-50%", y: "-50%" }}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b-[1.5px] border-[#141417] bg-[#FAF9F6] px-4 py-3">
                  <div className="min-w-0">
                    <p className="font-mono-meta text-[10px] font-semibold text-[#BE123C]">
                      {project.categoryLabel.toUpperCase()} // {project.focusArea.toUpperCase()}
                    </p>
                    <Dialog.Title className="mt-0.5 font-display text-xl font-bold leading-tight text-[#111113] sm:text-2xl">
                      {project.title}
                    </Dialog.Title>
                    <Dialog.Description className="sr-only">
                      {project.summary}
                    </Dialog.Description>
                  </div>

                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 border border-[#141417] bg-[#FFFFFF] px-3 py-2 font-mono-meta text-[11px] font-semibold text-[#111113] transition-colors hover:bg-[#141417] hover:text-[#FFFFFF]"
                    >
                      <i className="ri-close-line text-base" aria-hidden="true" />
                      <span>Close</span>
                    </button>
                  </Dialog.Close>
                </div>

                <img
                  src={resolvePublicAsset(project.image)}
                  alt={`${project.title} full project view`}
                  width={size.width}
                  height={size.height}
                  loading="lazy"
                  className="block max-h-[340px] w-full border-b-[1.5px] border-[#141417] object-cover"
                />

                <div className="flex flex-col gap-4 p-4 sm:p-5">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="bg-[#141417] px-2 py-1 font-mono-meta text-[10px] font-semibold text-[#FFFFFF]">
                      {project.categoryLabel}
                    </span>
                    <span className="border border-[#141417] bg-[#FFFFFF] px-2 py-1 font-mono-meta text-[10px] font-semibold text-[#111113]">
                      {project.focusArea}
                    </span>
                  </div>

                  <p className="max-w-[70ch] text-sm leading-[1.6] text-[#4A4A52]">
                    {project.description}
                  </p>

                  <div>
                    <p className="font-mono-meta text-[10px] font-semibold tracking-wide text-[#4A4A52]">
                      STACK
                    </p>
                    <ul className="mt-1.5 flex flex-wrap gap-1.5" aria-label="Project technology stack">
                      {project.tools.map((tool) => (
                        <li
                          key={tool}
                          className="border border-[#141417] bg-[#FFFFFF] px-2 py-1 font-mono-meta text-[10px] font-medium text-[#111113]"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-[#141417] pt-3">
                    {hasWebLink && (
                      <a
                        href={project.webLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center border border-[#141417] bg-[#141417] px-3.5 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:border-[#BE123C] hover:bg-[#BE123C]"
                      >
                        Website
                      </a>
                    )}
                    {hasCodeLink && (
                      <a
                        href={project.codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center border border-[#141417] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#111113] transition-colors hover:border-[#BE123C] hover:text-[#BE123C]"
                      >
                        Source Code
                      </a>
                    )}
                    {!hasWebLink && !hasCodeLink && (
                      <p className="text-xs leading-[1.5] text-[#4A4A52]">
                        No public link is listed for this project.
                      </p>
                    )}
                  </div>

                  {onStepProject && (
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#141417] pt-3">
                      <button
                        type="button"
                        onClick={() => onStepProject(-1)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#141417] bg-[#FFFFFF] px-3 py-2 font-mono-meta text-[11px] font-semibold text-[#111113] transition-colors hover:bg-[#141417] hover:text-[#FFFFFF]"
                      >
                        <i className="ri-arrow-left-s-line text-base" aria-hidden="true" />
                        <span>Previous Project</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onStepProject(1)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#141417] bg-[#FFFFFF] px-3 py-2 font-mono-meta text-[11px] font-semibold text-[#111113] transition-colors hover:bg-[#141417] hover:text-[#FFFFFF]"
                      >
                        <span>Next Project</span>
                        <i className="ri-arrow-right-s-line text-base" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </Dialog.Root>
    </MotionConfig>
  );
}
