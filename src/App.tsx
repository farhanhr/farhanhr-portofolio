import { useState } from "react";
import { BookSpread } from "./components/book/BookSpread";
import { OverviewChapter } from "./components/chapters/OverviewChapter";
import { ProjectModal } from "./components/chapters/ProjectModal";
import { ProjectsChapter } from "./components/chapters/ProjectsChapter";
import { ToolsChapter } from "./components/chapters/ToolsChapter";
import { CHAPTERS, PROJECTS, type ChapterId, type ProjectItem } from "./data";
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
      className="flex flex-col gap-4 rounded-[2px] border-[1.5px] border-[#141417] bg-[#FFFFFF] p-5"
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
          className="min-h-[44px] rounded-[2px] border border-[#141417] bg-[#141417] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:border-[#BE123C] hover:bg-[#BE123C]"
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
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const {
    activeChapter,
    chapterIndex,
    direction,
    canGoPrev,
    canGoNext,
    goToChapter,
    goPrev,
    goNext,
  } = useChapterNavigation({ isModalOpen: selectedProject !== null });

  const handleInspectFeaturedProject = (slug: string) => {
    const project = PROJECTS.find((item) => item.slug === slug);
    goToChapter("projects");
    if (project) {
      setSelectedProject(project);
    }
  };

  const handleStepProject = (step: 1 | -1) => {
    setSelectedProject((current) => {
      if (!current) {
        return current;
      }
      const index = PROJECTS.findIndex((project) => project.slug === current.slug);
      const nextIndex = (index + step + PROJECTS.length) % PROJECTS.length;
      return PROJECTS[nextIndex];
    });
  };

  return (
    <>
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
        {activeChapter === "overview" ? (
          <OverviewChapter
            onNavigateChapter={goToChapter}
            onInspectFeaturedProject={handleInspectFeaturedProject}
          />
        ) : activeChapter === "projects" ? (
          <ProjectsChapter onSelectProject={setSelectedProject} />
        ) : activeChapter === "tools" ? (
          <ToolsChapter onNavigateChapter={goToChapter} />
        ) : (
          <ChapterSlot chapterId={activeChapter} onGoToChapter={goToChapter} />
        )}
      </BookSpread>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStepProject={handleStepProject}
      />
    </>
  );
}

export default App;
