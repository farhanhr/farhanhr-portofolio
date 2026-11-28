import { useCallback, useEffect, useState } from "react";
import { CHAPTERS, type ChapterId } from "../data";

export type TurnDirection = 1 | -1;

export type UseChapterNavigationOptions = {
  isModalOpen?: boolean;
};

export type UseChapterNavigationResult = {
  activeChapter: ChapterId;
  chapterIndex: number;
  direction: TurnDirection;
  canGoPrev: boolean;
  canGoNext: boolean;
  goToChapter: (id: ChapterId) => void;
  goPrev: () => void;
  goNext: () => void;
};

const VALID_CHAPTER_IDS = new Set<ChapterId>(CHAPTERS.map((chapter) => chapter.id));

function parseChapterFromHash(hash: string): ChapterId {
  const cleaned = hash.replace(/^#/, "").trim().toLowerCase();
  if (VALID_CHAPTER_IDS.has(cleaned as ChapterId)) {
    return cleaned as ChapterId;
  }
  return "overview";
}

function getChapterIndex(id: ChapterId): number {
  const index = CHAPTERS.findIndex((chapter) => chapter.id === id);
  return index >= 0 ? index : 0;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
    return true;
  }
  return target.isContentEditable;
}

export function useChapterNavigation(
  options: UseChapterNavigationOptions = {},
): UseChapterNavigationResult {
  const { isModalOpen = false } = options;

  const [state, setState] = useState<{ activeChapter: ChapterId; direction: TurnDirection }>(() => ({
    activeChapter:
      typeof window !== "undefined" ? parseChapterFromHash(window.location.hash) : "overview",
    direction: 1,
  }));

  const goToChapter = useCallback((id: ChapterId) => {
    setState((prev) => {
      if (prev.activeChapter === id) {
        return prev;
      }
      const prevIdx = getChapterIndex(prev.activeChapter);
      const nextIdx = getChapterIndex(id);
      const nextDirection: TurnDirection = nextIdx >= prevIdx ? 1 : -1;
      return {
        activeChapter: id,
        direction: nextDirection,
      };
    });

    if (typeof window !== "undefined") {
      const targetHash = `#${id}`;
      if (window.location.hash !== targetHash) {
        // Use pushState so hash updates without forcing abrupt scroll jumps.
        window.history.pushState(null, "", targetHash);
      }
    }
  }, []);

  const chapterIndex = getChapterIndex(state.activeChapter);
  const canGoPrev = chapterIndex > 0;
  const canGoNext = chapterIndex < CHAPTERS.length - 1;

  const goPrev = useCallback(() => {
    const idx = getChapterIndex(state.activeChapter);
    if (idx > 0) {
      goToChapter(CHAPTERS[idx - 1].id);
    }
  }, [state.activeChapter, goToChapter]);

  const goNext = useCallback(() => {
    const idx = getChapterIndex(state.activeChapter);
    if (idx < CHAPTERS.length - 1) {
      goToChapter(CHAPTERS[idx + 1].id);
    }
  }, [state.activeChapter, goToChapter]);

  useEffect(() => {
    const syncFromHash = () => {
      const hashChapter = parseChapterFromHash(window.location.hash);
      setState((prev) => {
        if (prev.activeChapter === hashChapter) {
          return prev;
        }
        const prevIdx = getChapterIndex(prev.activeChapter);
        const nextIdx = getChapterIndex(hashChapter);
        return {
          activeChapter: hashChapter,
          direction: nextIdx >= prevIdx ? 1 : -1,
        };
      });
    };

    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isModalOpen || event.defaultPrevented) {
        return;
      }
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      if (isEditableElement(event.target)) {
        return;
      }

      if (event.key === "ArrowLeft") {
        if (canGoPrev) {
          event.preventDefault();
          goPrev();
        }
        return;
      }

      if (event.key === "ArrowRight") {
        if (canGoNext) {
          event.preventDefault();
          goNext();
        }
        return;
      }

      const numericSlot = Number(event.key);
      if (Number.isInteger(numericSlot) && numericSlot >= 1 && numericSlot <= CHAPTERS.length) {
        event.preventDefault();
        goToChapter(CHAPTERS[numericSlot - 1].id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen, canGoPrev, canGoNext, goPrev, goNext, goToChapter]);

  return {
    activeChapter: state.activeChapter,
    chapterIndex,
    direction: state.direction,
    canGoPrev,
    canGoNext,
    goToChapter,
    goPrev,
    goNext,
  };
}
