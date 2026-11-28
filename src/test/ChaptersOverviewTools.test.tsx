import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { OverviewChapter } from "../components/chapters/OverviewChapter";
import { ToolIcon } from "../components/chapters/ToolIcon";
import { ToolsChapter } from "../components/chapters/ToolsChapter";
import { TOOLS } from "../data";

describe("OverviewChapter", () => {
  it("renders only the data prologue and stack strip without legacy blocks", () => {
    render(<OverviewChapter />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /data analytics, machine learning, and the decisions they support/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("diagonal-seam-svg")).toBeInTheDocument();
    expect(screen.getByText("PROLOGUE // 序章")).toBeInTheDocument();

    const copy = document.body.textContent ?? "";
    expect(copy).toMatch(/data analytics/i);
    expect(copy).toMatch(/machine learning/i);
    expect(copy).not.toMatch(/software engineering/i);
    expect(copy).not.toMatch(/disciplines/i);
    expect(copy).not.toMatch(/editor's note/i);
    expect(copy).not.toMatch(/next: ch\. 02 projects/i);

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders the six-item data stack strip with real tool icons", () => {
    render(<OverviewChapter />);

    const stack = screen.getByRole("region", { name: "Data stack" });
    for (const name of ["Python", "SQL", "Pandas", "XGBoost", "Streamlit", "Power BI"]) {
      expect(within(stack).getByText(name)).toBeInTheDocument();
    }
    expect(within(stack).getAllByTestId(/^tool-icon-/)).toHaveLength(6);
  });
});

describe("ToolsChapter", () => {
  it("renders all 18 verified tools in one unified spread without role group headers", () => {
    render(<ToolsChapter />);

    const panel = screen.getByRole("region", { name: "Tool stack" });
    for (const tool of TOOLS) {
      expect(within(panel).getByText(tool.name)).toBeInTheDocument();
    }

    expect(within(panel).getAllByTestId(/^tool-icon-/)).toHaveLength(TOOLS.length);
    expect(
      screen.queryByRole("heading", { name: /AI, ML & Data Science/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /Backend & Systems/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /Frontend & Workflow/i }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("exposes monochrome-to-color hover hooks and invert wells for bright brand colors", () => {
    render(<ToolsChapter />);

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
});
