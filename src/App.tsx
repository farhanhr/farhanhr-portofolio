import { useState } from "react";
import { BookSpread } from "./components/book/BookSpread";
import { ContactChapter } from "./components/chapters/ContactChapter";
import { OverviewChapter } from "./components/chapters/OverviewChapter";
import { ProjectModal } from "./components/chapters/ProjectModal";
import { ProjectsChapter } from "./components/chapters/ProjectsChapter";
import { ToolsChapter } from "./components/chapters/ToolsChapter";
import { PROFILE, PROJECTS, type ProjectItem } from "./data";
import { useChapterNavigation } from "./hooks/useChapterNavigation";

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
          <ContactChapter profile={PROFILE} onNavigateChapter={goToChapter} />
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
