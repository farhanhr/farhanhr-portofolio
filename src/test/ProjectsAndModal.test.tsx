import { useState } from "react";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "../App";
import { ProjectModal } from "../components/chapters/ProjectModal";
import { ProjectsChapter } from "../components/chapters/ProjectsChapter";
import { PROJECTS, type ProjectItem } from "../data";

function ModalHarness({ initialProject = null }: { initialProject?: ProjectItem | null }) {
  const [project, setProject] = useState<ProjectItem | null>(initialProject);

  return (
    <>
      <ProjectsChapter onSelectProject={setProject} />
      <ProjectModal
        project={project}
        onClose={() => setProject(null)}
        onStepProject={(step) => {
          setProject((current) => {
            if (!current) {
              return current;
            }
            const index = PROJECTS.findIndex((item) => item.slug === current.slug);
            return PROJECTS[(index + step + PROJECTS.length) % PROJECTS.length];
          });
        }}
      />
    </>
  );
}

describe("ProjectsChapter filtering and spread pagination", () => {
  it("renders four projects on the first spread and three on the second", async () => {
    const user = userEvent.setup();
    render(<ProjectsChapter onSelectProject={vi.fn()} />);

    expect(screen.getAllByRole("button", { name: /Open project details:/ })).toHaveLength(4);
    expect(screen.getByText("SPREAD 01 / 02")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Next project spread" }));

    expect(screen.getByText("SPREAD 02 / 02")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /Open project details:/ })).toHaveLength(3);
    expect(
      screen.getByRole("button", { name: /Open project details: Not Medyum Rest API/i }),
    ).toBeInTheDocument();
  });

  it("filters by category, resets the spread to page one, and restores all projects", async () => {
    const user = userEvent.setup();
    render(<ProjectsChapter onSelectProject={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: "Next project spread" }));
    expect(screen.getByText("SPREAD 02 / 02")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Data (2)" }));

    expect(screen.getByText("SPREAD 01 / 01")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /Open project details:/ })).toHaveLength(2);
    expect(
      screen.getByRole("button", { name: /Open project details: Ecommerce Analytics Dashboard/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Open project details: Terralitik/i }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "AI & ML (3)" }));
    expect(screen.getAllByRole("button", { name: /Open project details:/ })).toHaveLength(3);

    await user.click(screen.getByRole("button", { name: "All (7)" }));
    expect(screen.getAllByRole("button", { name: /Open project details:/ })).toHaveLength(4);
  });
});

describe("ProjectModal accessibility and links", () => {
  it("opens from a project panel, shows details, steps projects, and closes on Escape with focus restored", async () => {
    const user = userEvent.setup();
    render(<ModalHarness />);

    const trigger = screen.getByRole("button", {
      name: /Open project details: Terralitik - Java Drought Risk EWS/i,
    });
    await user.click(trigger);

    const dialog = screen.getByRole("dialog", { name: /Terralitik - Java Drought Risk EWS/i });
    expect(within(dialog).getByText(/An early warning system/i)).toBeInTheDocument();
    expect(within(dialog).getByRole("link", { name: "Website" })).toHaveAttribute(
      "href",
      "https://terralitik-ews.streamlit.app/",
    );
    expect(within(dialog).getByRole("link", { name: "Source Code" })).toHaveAttribute(
      "href",
      "https://github.com/farhanhr/terralitik",
    );

    await user.click(within(dialog).getByRole("button", { name: "Next Project" }));
    expect(
      screen.getByRole("dialog", { name: /Behavioral Risk Analysis & Warning System/i }),
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("hides the Website link when webLink is empty and keeps valid Source Code links", () => {
    const project = PROJECTS.find((item) => item.slug === "not-medyum-rest-api") ?? null;
    render(<ModalHarness initialProject={project} />);

    const dialog = screen.getByRole("dialog", { name: /Not Medyum Rest API/i });
    expect(within(dialog).queryByRole("link", { name: "Website" })).not.toBeInTheDocument();
    expect(within(dialog).getByRole("link", { name: "Source Code" })).toHaveAttribute(
      "href",
      "https://github.com/farhanhr/go-api-hex-architecture",
    );
    expect(within(dialog).getByRole("link", { name: "Source Code" })).toHaveAttribute(
      "target",
      "_blank",
    );
    expect(within(dialog).getByRole("link", { name: "Source Code" })).toHaveAttribute(
      "rel",
      "noopener noreferrer",
    );
  });
});

describe("chapter shortcuts while a project is open", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "#projects");
  });

  it("keeps the chapter in place during ArrowRight while the modal is open, then resumes after Escape", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole("heading", { level: 1, name: "Projects" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Next project spread" }));
    await user.click(
      screen.getByRole("button", { name: /Open project details: Not Medyum Rest API/i }),
    );

    expect(screen.getByRole("dialog", { name: /Not Medyum Rest API/i })).toBeInTheDocument();

    await user.keyboard("{ArrowRight}");
    expect(document.querySelector("#active-chapter-heading")).toHaveTextContent("Projects");
    expect(screen.getByRole("dialog", { name: /Not Medyum Rest API/i })).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Projects" })).toBeInTheDocument();

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("heading", { level: 1, name: "Tools" })).toBeInTheDocument();
  });
});
