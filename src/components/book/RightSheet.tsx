import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { CHAPTERS, type ChapterId } from "../../data";
import { useActionVfx } from "../../hooks/useActionVfx";
import type { TurnDirection } from "../../hooks/useChapterNavigation";
import { ActionVfxOverlay } from "../manga/ActionVfxOverlay";
import { MangaBackdropVectors } from "../manga/MangaBackdropVectors";
import { SakugaButton } from "../manga/SakugaButton";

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

const pageTurnVariants: Variants = {
  enter: (direction: TurnDirection) => ({
    opacity: 0.35,
    rotateY: direction > 0 ? 24 : -24,
    zIndex: 1,
  }),
  center: {
    opacity: 1,
    rotateY: 0,
    zIndex: 1,
  },
  exit: (direction: TurnDirection) => ({
    opacity: 0,
    rotateY: direction > 0 ? -72 : 48,
    zIndex: 2,
    pointerEvents: "none",
  }),
};

const foldShadowVariants: Variants = {
  enter: { opacity: 0.85 },
  center: { opacity: 0 },
  exit: { opacity: 1 },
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
      className="relative flex min-w-0 max-w-full flex-col bg-[#FAF9F6] p-4 sm:p-5 lg:h-full lg:min-h-0 lg:overflow-hidden lg:p-6"
    >
      <ActionVfxOverlay />
      <MangaBackdropVectors variant="right" />
      {/* Paper crease depth next to center binding on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[18px] spine-fold-right lg:block"
      />

      <div aria-live="polite" className="sr-only">
        {`Chapter ${currentChapter.number}: ${currentChapter.title}`}
      </div>

      <header className="relative z-10 mb-4 flex flex-wrap items-end justify-between gap-3 border-b-[1.5px] border-[#141417] pb-3.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono-meta text-[11px] font-semibold text-[#4A4A52]">
            <span className="rounded-[2px] bg-[#141417] px-1.5 py-0.5 text-[#FFFFFF]">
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
            className="mt-1.5 font-display text-2xl font-bold leading-tight text-[#111113] sm:text-[28px]"
          >
            {currentChapter.title}
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <SakugaButton
            variant="secondary"
            onClick={onPrev}
            disabled={!canGoPrev}
            aria-label={
              prevChapter ? `Previous chapter: ${prevChapter.title}` : "Previous chapter unavailable"
            }
            className="px-3"
          >
            <i className="ri-arrow-left-s-line text-base" aria-hidden="true" />
            <span>Prev</span>
          </SakugaButton>

          <SakugaButton
            variant="primary"
            onClick={onNext}
            disabled={!canGoNext}
            aria-label={nextChapter ? `Next chapter: ${nextChapter.title}` : "Next chapter unavailable"}
            className="px-3"
          >
            <span>Next</span>
            <i className="ri-arrow-right-s-line text-base" aria-hidden="true" />
          </SakugaButton>
        </div>
      </header>

      <div
        data-testid="page-turn-stage"
        className="page-turn-stage relative z-10 min-h-0 min-w-0 flex-1"
        style={{ perspective: "1800px" }}
      >
        <div
          ref={scrollContainerRef}
          data-testid="right-sheet-scroll"
          className="relative h-full min-w-0 max-w-full overflow-x-clip lg:overflow-y-auto lg:pr-1"
        >
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.div
              key={activeChapter}
              data-testid="page-turn-leaf"
              data-chapter={activeChapter}
              custom={direction}
              variants={pageTurnVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: "left center",
                transformPerspective: 1800,
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
              }}
              className="page-turn-leaf relative min-w-0 w-full max-w-full overflow-x-clip"
            >
              <motion.div
                aria-hidden="true"
                data-testid="page-turn-fold"
                variants={foldShadowVariants}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-24"
                style={{
                  background: "linear-gradient(to right, rgba(20,20,23,0.22), transparent)",
                }}
              />

              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <footer className="relative z-10 mt-5 flex items-center justify-between gap-2 border-t border-[#141417] pt-3 lg:hidden">
        <SakugaButton
          variant="secondary"
          onClick={onPrev}
          disabled={!canGoPrev}
          aria-label={prevChapter ? `Return to ${prevChapter.title}` : "At first chapter"}
          className="min-w-0 flex-1 justify-start px-3"
        >
          <i className="ri-arrow-left-s-line text-base" aria-hidden="true" />
          <span className="truncate">{prevChapter ? prevChapter.title : "Start"}</span>
        </SakugaButton>

        <SakugaButton
          variant="primary"
          onClick={onNext}
          disabled={!canGoNext}
          aria-label={nextChapter ? `Continue to ${nextChapter.title}` : "At final chapter"}
          className="min-w-0 flex-1 justify-end px-3"
        >
          <span className="truncate">{nextChapter ? nextChapter.title : "Colophon"}</span>
          <i className="ri-arrow-right-s-line text-base" aria-hidden="true" />
        </SakugaButton>
      </footer>
    </main>
  );
}
