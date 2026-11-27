import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CHAPTERS, type ChapterId } from "../../data";
import { useActionVfx } from "../../hooks/useActionVfx";
import type { TurnDirection } from "../../hooks/useChapterNavigation";
import { cn } from "../../lib/cn";
import { ActionVfxOverlay } from "../manga/ActionVfxOverlay";

export type RightSheetProps = {
  activeChapter: ChapterId;
  chapterIndex: number;
  direction: TurnDirection;
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  children: ReactNode;
};

const pageTurnVariants = {
  enter: (direction: TurnDirection) => ({
    opacity: 0,
    rotateY: direction > 0 ? -7 : 5,
    x: direction > 0 ? 12 : -10,
  }),
  center: {
    opacity: 1,
    rotateY: 0,
    x: 0,
  },
  exit: (direction: TurnDirection) => ({
    opacity: 0,
    rotateY: direction > 0 ? 6 : -6,
    x: direction > 0 ? -8 : 8,
  }),
};

export function RightSheet({
  activeChapter,
  chapterIndex,
  direction,
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
  children,
}: RightSheetProps) {
  const currentChapter = CHAPTERS[chapterIndex] ?? CHAPTERS[0];
  const prevChapter = canGoPrev ? CHAPTERS[chapterIndex - 1] : null;
  const nextChapter = canGoNext ? CHAPTERS[chapterIndex + 1] : null;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const prevChapterRef = useRef<ChapterId>(activeChapter);
  const { triggerVfx } = useActionVfx();

  useEffect(() => {
    if (prevChapterRef.current !== activeChapter) {
      prevChapterRef.current = activeChapter;
      triggerVfx("page-turn");
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0;
      }
    }

    const activeEl = document.activeElement;
    if (activeEl instanceof HTMLButtonElement && activeEl.disabled) {
      headingRef.current?.focus({ preventScroll: true });
    }
  }, [activeChapter, triggerVfx]);

  return (
    <main
      id="chapter-panel"
      tabIndex={-1}
      aria-labelledby="active-chapter-heading"
      className="relative flex flex-col min-w-0 lg:h-full lg:min-h-0 lg:overflow-hidden bg-[#FAF9F6] p-4 sm:p-5 lg:p-6"
    >
      <ActionVfxOverlay />
      {/* Paper crease depth next to center binding on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-[18px] spine-fold-right"
      />

      <div aria-live="polite" className="sr-only">
        {`Chapter ${currentChapter.number}: ${currentChapter.title}`}
      </div>

      <header className="relative z-10 border-b-[1.5px] border-[#141417] pb-3.5 mb-4 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono-meta text-[11px] font-semibold text-[#4A4A52]">
            <span className="px-1.5 py-0.5 bg-[#141417] text-[#FFFFFF] rounded-[2px]">
              {currentChapter.code}
            </span>
            <span className="font-jp-marker text-[#BE123C]">{currentChapter.jpLabel}</span>
            <span>
              PAGE {String(chapterIndex + 1).padStart(2, "0")} /{" "}
              {String(CHAPTERS.length).padStart(2, "0")}
            </span>
          </div>

          <h1
            ref={headingRef}
            id="active-chapter-heading"
            tabIndex={-1}
            className="mt-1.5 font-display text-2xl sm:text-[28px] font-bold leading-tight text-[#111113]"
          >
            {currentChapter.title}
          </h1>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onPrev}
            disabled={!canGoPrev}
            aria-label={
              prevChapter ? `Previous chapter: ${prevChapter.title}` : "Previous chapter unavailable"
            }
            className={cn(
              "min-h-[44px] min-w-[44px] px-3 border border-[#141417] rounded-[2px] inline-flex items-center gap-1.5 font-mono-meta text-xs font-semibold transition-colors",
              canGoPrev
                ? "bg-[#FFFFFF] text-[#111113] hover:bg-[#141417] hover:text-[#FFFFFF]"
                : "bg-[#FAF9F6] text-[#4A4A52] opacity-45",
            )}
          >
            <i className="ri-arrow-left-s-line text-base" aria-hidden="true" />
            <span>Prev</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={!canGoNext}
            aria-label={
              nextChapter ? `Next chapter: ${nextChapter.title}` : "Next chapter unavailable"
            }
            className={cn(
              "min-h-[44px] min-w-[44px] px-3 border border-[#141417] rounded-[2px] inline-flex items-center gap-1.5 font-mono-meta text-xs font-semibold transition-colors",
              canGoNext
                ? "bg-[#FFFFFF] text-[#111113] hover:bg-[#BE123C] hover:border-[#BE123C] hover:text-[#FFFFFF]"
                : "bg-[#FAF9F6] text-[#4A4A52] opacity-45",
            )}
          >
            <span>Next</span>
            <i className="ri-arrow-right-s-line text-base" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        ref={scrollContainerRef}
        data-testid="right-sheet-scroll"
        className="relative z-10 flex-1 min-h-0 overflow-x-clip lg:overflow-y-auto lg:pr-1"
      >
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.div
            key={activeChapter}
            custom={direction}
            variants={pageTurnVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left center", transformPerspective: 1600 }}
            className="w-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>

      <footer className="relative z-10 mt-5 pt-3 border-t border-[#141417] flex items-center justify-between gap-2 lg:hidden">
        <button
          type="button"
          onClick={onPrev}
          disabled={!canGoPrev}
          aria-label={prevChapter ? `Return to ${prevChapter.title}` : "At first chapter"}
          className={cn(
            "min-h-[44px] px-3 border border-[#141417] rounded-[2px] inline-flex items-center gap-1.5 font-mono-meta text-xs font-semibold transition-colors",
            canGoPrev
              ? "bg-[#FFFFFF] text-[#111113] active:bg-[#141417] active:text-[#FFFFFF]"
              : "bg-[#FAF9F6] text-[#4A4A52] opacity-45",
          )}
        >
          <i className="ri-arrow-left-s-line text-base" aria-hidden="true" />
          <span>{prevChapter ? prevChapter.title : "Start"}</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={!canGoNext}
          aria-label={nextChapter ? `Continue to ${nextChapter.title}` : "At final chapter"}
          className={cn(
            "min-h-[44px] px-3 border border-[#141417] rounded-[2px] inline-flex items-center gap-1.5 font-mono-meta text-xs font-semibold transition-colors",
            canGoNext
              ? "bg-[#141417] text-[#FFFFFF] active:bg-[#BE123C]"
              : "bg-[#FAF9F6] text-[#4A4A52] opacity-45",
          )}
        >
          <span>{nextChapter ? nextChapter.title : "Colophon"}</span>
          <i className="ri-arrow-right-s-line text-base" aria-hidden="true" />
        </button>
      </footer>
    </main>
  );
}
