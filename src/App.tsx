import { BookSpread } from "./components/book/BookSpread";
import { CHAPTERS, type ChapterId } from "./data";
import { useChapterNavigation } from "./hooks/useChapterNavigation";

type ChapterSlotProps = {
  chapterId: ChapterId;
  onGoToChapter: (id: ChapterId) => void;
};

function ChapterSlot({ chapterId, onGoToChapter }: ChapterSlotProps) {
  const index = CHAPTERS.findIndex((chapter) => chapter.id === chapterId);
  const current = CHAPTERS[index] ?? CHAPTERS[0];
  const next = CHAPTERS[index + 1] ?? CHAPTERS[0];

  return (
    <section
      aria-label={`${current.title} chapter content`}
      className="bg-[#FFFFFF] border-[1.5px] border-[#141417] rounded-[2px] p-5 flex flex-col gap-4"
    >
      <div className="flex items-center justify-between border-b border-[#141417] pb-2.5 font-mono-meta text-xs text-[#4A4A52]">
        <span>{current.code}</span>
        <span className="font-jp-marker text-[#111113]">{current.jpLabel}</span>
      </div>

      <div>
        <h2 className="font-display text-lg font-bold text-[#111113]">{current.title}</h2>
        <p className="mt-1 text-sm text-[#4A4A52]">{current.subtitle}</p>
      </div>

      <div>
        <button
          type="button"
          onClick={() => onGoToChapter(next.id)}
          className="min-h-[44px] px-4 py-2 border border-[#141417] rounded-[2px] bg-[#141417] text-[#FFFFFF] text-xs font-semibold hover:bg-[#BE123C] hover:border-[#BE123C] transition-colors"
        >
          {index < CHAPTERS.length - 1
            ? `Open ${next.code}: ${next.title}`
            : `Back to ${CHAPTERS[0].code}: ${CHAPTERS[0].title}`}
        </button>
      </div>
    </section>
  );
}

export function App() {
  const {
    activeChapter,
    chapterIndex,
    direction,
    canGoPrev,
    canGoNext,
    goToChapter,
    goPrev,
    goNext,
  } = useChapterNavigation({ isModalOpen: false });

  return (
    <BookSpread
      activeChapter={activeChapter}
      chapterIndex={chapterIndex}
      direction={direction}
      canGoPrev={canGoPrev}
      canGoNext={canGoNext}
      onSelectChapter={goToChapter}
      onPrev={goPrev}
      onNext={goNext}
    >
      <ChapterSlot chapterId={activeChapter} onGoToChapter={goToChapter} />
    </BookSpread>
  );
}

export default App;
