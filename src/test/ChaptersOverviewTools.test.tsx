import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { OverviewChapter } from "../components/chapters/OverviewChapter";
import { ToolIcon } from "../components/chapters/ToolIcon";
import { ToolsChapter } from "../components/chapters/ToolsChapter";
import { TOOLS, TOOL_GROUPS } from "../data";

describe("OverviewChapter", () => {
  it("renders the diagonal prologue, three disciplines, and featured project plate", () => {
    render(<OverviewChapter onNavigateChapter={vi.fn()} onInspectFeaturedProject={vi.fn()} />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /AI models, data pipelines, and the software around them/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("diagonal-seam-svg")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 3, name: "AI & Machine Learning" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Data Analytics & EWS" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Software Engineering" }),
    ).toBeInTheDocument();

    const featuredImage = screen.getByRole("img", {
      name: /Terralitik - Java Drought Risk EWS dashboard preview/i,
    });
    expect(featuredImage).toHaveAttribute("width", "1126");
    expect(featuredImage).toHaveAttribute("height", "608");

    const copy = document.body.textContent ?? "";
    expect(copy).not.toMatch(
      /revolutionary|next generation|cutting edge|seamless|game changer|unlock the power/i,
    );
  });

  it("triggers chapter navigation and featured project inspection from real buttons", async () => {
    const user = userEvent.setup();
    const onNavigateChapter = vi.fn();
    const onInspectFeaturedProject = vi.fn();

    render(
      <OverviewChapter
        onNavigateChapter={onNavigateChapter}
        onInspectFeaturedProject={onInspectFeaturedProject}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Open Ch. 02: Selected Works" }));
    expect(onNavigateChapter).toHaveBeenCalledWith("projects");

    await user.click(screen.getByRole("button", { name: "Inspect project plate" }));
    expect(onInspectFeaturedProject).toHaveBeenCalledWith("terralitik-java-drought-ews");

    await user.click(
      screen.getByRole("button", {
        name: /Inspect featured project: Terralitik - Java Drought Risk EWS/i,
      }),
    );
    expect(onInspectFeaturedProject).toHaveBeenCalledTimes(2);

    await user.click(screen.getByRole("button", { name: "Next: Ch. 02 Projects" }));
    expect(onNavigateChapter).toHaveBeenCalledTimes(2);
  });
});

describe("ToolsChapter", () => {
  it("groups every verified tool across three unequal domain panels", () => {
    render(<ToolsChapter onNavigateChapter={vi.fn()} />);

    for (const group of TOOL_GROUPS) {
      const panel = screen.getByRole("region", { name: new RegExp(group.label.replace("&", "and"), "i") });
      expect(within(panel).getByRole("heading", { level: 2, name: group.label })).toBeInTheDocument();
    }

    const aiPanel = screen.getByRole("region", { name: /AI, ML and Data Science tools/i });
    const backendPanel = screen.getByRole("region", { name: /Backend and systems tools/i });
    const frontendPanel = screen.getByRole("region", { name: /Frontend and workflow tools/i });

    for (const tool of TOOLS) {
      const panel =
        tool.group === "ai-data"
          ? aiPanel
          : tool.group === "backend"
            ? backendPanel
            : frontendPanel;
      expect(within(panel).getByText(tool.name)).toBeInTheDocument();
    }

    expect(screen.getAllByTestId(/^tool-icon-/)).toHaveLength(TOOLS.length);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("exposes monochrome-to-color hover hooks and invert wells for bright brand colors", () => {
    render(<ToolsChapter onNavigateChapter={vi.fn()} />);

    const pythonIcon = screen.getByTestId("tool-icon-python");
    expect(pythonIcon).toHaveAttribute("aria-hidden", "true");
    expect(pythonIcon).toHaveAttribute("data-hover-color", "#3776AB");
    expect(pythonIcon.getAttribute("style")).toContain("--tool-hover-color: #3776AB");
    expect(pythonIcon).not.toHaveAttribute("data-invert-well");

    const javascriptIcon = screen.getByTestId("tool-icon-javascript");
    expect(javascriptIcon).toHaveAttribute("data-hover-color", "#F7DF1E");
    expect(javascriptIcon).toHaveAttribute("data-invert-well", "true");

    const powerBiIcon = screen.getByTestId("tool-icon-powerbi");
    expect(powerBiIcon).toHaveAttribute("data-invert-well", "true");
  });

  it("renders the fallback remixicon for tools outside simple-icons", () => {
    render(<ToolIcon iconKey="xgboost" hoverColor="#0F62FE" />);

    const icon = screen.getByTestId("tool-icon-xgboost");
    expect(icon.querySelector("i")).toHaveClass("ri-node-tree");
  });

  it("navigates to the projects chapter from the stack footer", async () => {
    const user = userEvent.setup();
    const onNavigateChapter = vi.fn();

    render(<ToolsChapter onNavigateChapter={onNavigateChapter} />);
    await user.click(screen.getByRole("button", { name: "See the work: Ch. 02 Projects" }));

    expect(onNavigateChapter).toHaveBeenCalledWith("projects");
  });
});
