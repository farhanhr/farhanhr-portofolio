import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { PROFILE, type ChapterId } from "../../data";
import { ActionVfxProvider } from "../../hooks/useActionVfx";
import type { TurnDirection } from "../../hooks/useChapterNavigation";
import { LeftSheet } from "./LeftSheet";
import { MobileBookBar } from "./MobileBookBar";
import { RightSheet } from "./RightSheet";

export type BookSpreadProps = {
  activeChapter: ChapterId;
  chapterIndex: number;
  direction: TurnDirection;
  canGoPrev: boolean;
  canGoNext: boolean;
  onSelectChapter: (id: ChapterId) => void;
  onPrev: () => void;
  onNext: () => void;
  children: ReactNode;
};

export function BookSpread({
  activeChapter,
  chapterIndex,
  direction,
  canGoPrev,
  canGoNext,
  onSelectChapter,
  onPrev,
  onNext,
  children,
}: BookSpreadProps) {
  return (
    <MotionConfig reducedMotion="user">
      <ActionVfxProvider>
        <div
          data-surface="desk"
          className="min-h-dvh bg-[#1B1B1E] p-2 sm:p-4 lg:p-6 flex flex-col items-center justify-center"
        >
          <a
            href="#chapter-panel"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#141417] focus:text-[#FFFFFF] focus:px-4 focus:py-2 focus:border focus:border-[#FFFFFF] focus:rounded-[2px]"
          >
            Skip to chapter content
          </a>

          <div className="w-full max-w-[1380px] bg-[#FAF9F6] border-[1.5px] border-[#141417] rounded-[2px] shadow-[0_18px_48px_rgba(0,0,0,0.42)] lg:grid lg:grid-cols-[minmax(320px,37%)_1px_minmax(0,1fr)] lg:items-stretch">
            <MobileBookBar
              profile={PROFILE}
              activeChapter={activeChapter}
              onSelectChapter={onSelectChapter}
            />

            <LeftSheet
              profile={PROFILE}
              activeChapter={activeChapter}
              onSelectChapter={onSelectChapter}
            />

            {/* Center binding seam separating static Left Sheet from dynamic Right Sheet */}
            <div aria-hidden="true" className="hidden lg:block w-px bg-[#141417]" />

            <RightSheet
              activeChapter={activeChapter}
              chapterIndex={chapterIndex}
              direction={direction}
              canGoPrev={canGoPrev}
              canGoNext={canGoNext}
              onPrev={onPrev}
              onNext={onNext}
            >
              {children}
            </RightSheet>
          </div>
        </div>
      </ActionVfxProvider>
    </MotionConfig>
  );
}
