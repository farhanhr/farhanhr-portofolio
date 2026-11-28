import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../App";
import { ActionVfxOverlay } from "../components/manga/ActionVfxOverlay";
import { DiagonalSplitPanel } from "../components/manga/DiagonalSplitPanel";
import { MangaBackdropVectors } from "../components/manga/MangaBackdropVectors";
import { MangaPanel } from "../components/manga/MangaPanel";
import { NarrativeCaption } from "../components/manga/NarrativeCaption";
import { SakugaButton } from "../components/manga/SakugaButton";
import { ActionVfxProvider, useActionVfx, type VfxKind } from "../hooks/useActionVfx";

function VfxTriggerHarness({ kind = "ink-slash" }: { kind?: VfxKind }) {
  const { triggerVfx } = useActionVfx();
  return (
    <div className="relative">
      <button type="button" onClick={() => triggerVfx(kind)}>
        Trigger VFX
      </button>
      <ActionVfxOverlay />
    </div>
  );
}

describe("MangaPanel and NarrativeCaption primitives", () => {
  it("renders hairline, panel, and focus strokes with clean paper/ink tones", () => {
    const { rerender } = render(
      <MangaPanel stroke="hairline" tone="paper" cornerTone bleedHeader={<span>CH.01</span>}>
        <p>Panel body</p>
      </MangaPanel>,
    );

    const panel = screen.getByText("Panel body").closest("[data-stroke]");
    expect(panel).toHaveAttribute("data-stroke", "hairline");
    expect(panel).toHaveClass("border");
    expect(panel).not.toHaveClass("border-4");
    expect(screen.getByText("CH.01")).toBeInTheDocument();

    rerender(
      <MangaPanel stroke="panel" tone="ink">
        <p>Ink panel</p>
      </MangaPanel>,
    );
    const inkPanel = screen.getByText("Ink panel").closest("[data-stroke]");
    expect(inkPanel).toHaveAttribute("data-stroke", "panel");
    expect(inkPanel).toHaveAttribute("data-surface", "ink");

    rerender(
      <MangaPanel stroke="focus" tone="crimson">
        <p>Focus panel</p>
      </MangaPanel>,
    );
    const focusPanel = screen.getByText("Focus panel").closest("[data-stroke]");
    expect(focusPanel).toHaveAttribute("data-stroke", "focus");
    expect(focusPanel).toHaveAttribute("data-surface", "crimson");
  });

  it("renders NarrativeCaption in both narration and dialogue modes", () => {
    const { rerender } = render(
      <NarrativeCaption tag="NOTE" accentRule>
        Factual system summary
      </NarrativeCaption>,
    );

    expect(screen.getByText("NOTE")).toBeInTheDocument();
    expect(screen.getByText("Factual system summary")).toBeInTheDocument();

    rerender(
      <NarrativeCaption variant="dialogue" tag="COLOPHON">
        Direct channels below
      </NarrativeCaption>,
    );
    expect(screen.getByText("COLOPHON")).toBeInTheDocument();
    expect(screen.getByText("Direct channels below")).toBeInTheDocument();
  });
});

describe("DiagonalSplitPanel SVG seams", () => {
  it("renders both split panes and precision non-scaling-stroke diagonal seams", () => {
    const { rerender } = render(
      <DiagonalSplitPanel
        slant="forward"
        leftContent={<p>Left Pane</p>}
        rightContent={<p>Right Pane</p>}
      />,
    );

    expect(screen.getByText("Left Pane")).toBeInTheDocument();
    expect(screen.getByText("Right Pane")).toBeInTheDocument();

    const svg = screen.getByTestId("diagonal-seam-svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("viewBox", "0 0 100 100");

    const lines = svg.querySelectorAll("line");
    expect(lines).toHaveLength(2);
    expect(lines[0]).toHaveAttribute("x1", "55.5");
    expect(lines[0]).toHaveAttribute("x2", "43.5");
    expect(lines[0]).toHaveAttribute("stroke", "#141417");
    expect(lines[0]).toHaveAttribute("stroke-width", "1.5");
    expect(lines[0]).toHaveAttribute("vector-effect", "non-scaling-stroke");

    rerender(
      <DiagonalSplitPanel
        slant="reverse"
        leftContent={<p>Left Reverse</p>}
        rightContent={<p>Right Reverse</p>}
      />,
    );
    const reverseLines = screen.getByTestId("diagonal-seam-svg").querySelectorAll("line");
    expect(reverseLines[0]).toHaveAttribute("x1", "43.5");
    expect(reverseLines[0]).toHaveAttribute("x2", "55.5");
  });
});

describe("MangaBackdropVectors", () => {
  it("renders decorative right and left vector layers as aria-hidden", () => {
    const { rerender } = render(<MangaBackdropVectors variant="right" />);

    const right = screen.getByTestId("manga-backdrop-right");
    expect(right).toHaveAttribute("aria-hidden", "true");
    expect(right).toHaveClass("pointer-events-none");
    expect(right.querySelectorAll("svg")).toHaveLength(3);

    rerender(<MangaBackdropVectors variant="left" />);

    const left = screen.getByTestId("manga-backdrop-left");
    expect(left).toHaveAttribute("aria-hidden", "true");
    expect(left.querySelectorAll("svg")).toHaveLength(1);
    expect(screen.queryByTestId("manga-backdrop-right")).not.toBeInTheDocument();
  });

  it("mounts both decorative layers behind the book spread", () => {
    render(<App />);

    expect(screen.getByTestId("manga-backdrop-left")).toBeInTheDocument();
    expect(screen.getByTestId("manga-backdrop-right")).toBeInTheDocument();
  });
});

describe("ActionVfxOverlay and useActionVfx", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    window.history.replaceState(null, "", "#overview");
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("stays invisible at rest, flashes briefly on trigger, and cleans up timer on unmount", () => {
    const clearTimeoutSpy = vi.spyOn(window, "clearTimeout");

    const { unmount } = render(
      <ActionVfxProvider>
        <VfxTriggerHarness kind="focus-burst" />
      </ActionVfxProvider>,
    );

    expect(screen.queryByTestId("action-vfx-overlay")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Trigger VFX" }));
    const overlay = screen.getByTestId("action-vfx-overlay");
    expect(overlay).toHaveAttribute("aria-hidden", "true");
    expect(overlay).toHaveAttribute("data-vfx-kind", "focus-burst");

    act(() => {
      vi.advanceTimersByTime(260);
    });
    expect(screen.queryByTestId("action-vfx-overlay")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Trigger VFX" }));
    expect(screen.getByTestId("action-vfx-overlay")).toBeInTheDocument();

    unmount();
    expect(clearTimeoutSpy).toHaveBeenCalled();
  });

  it("no-ops under prefers-reduced-motion: reduce", () => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === "(prefers-reduced-motion: reduce)",
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    render(
      <ActionVfxProvider>
        <VfxTriggerHarness kind="ink-slash" />
      </ActionVfxProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Trigger VFX" }));
    expect(screen.queryByTestId("action-vfx-overlay")).not.toBeInTheDocument();
  });

  it("fires page-turn VFX only on chapter navigation inside BookSpread", () => {
    render(<App />);
    expect(screen.queryByTestId("action-vfx-overlay")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /next chapter/i }));
    const overlay = screen.getByTestId("action-vfx-overlay");
    expect(overlay).toHaveAttribute("data-vfx-kind", "page-turn");

    act(() => {
      vi.advanceTimersByTime(260);
    });
    expect(screen.queryByTestId("action-vfx-overlay")).not.toBeInTheDocument();
  });
});

describe("SakugaButton secondary micro-VFX", () => {
  function mockMatchMedia(reduced: boolean) {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: reduced && query === "(prefers-reduced-motion: reduce)",
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  }

  beforeEach(() => {
    vi.useFakeTimers();
    mockMatchMedia(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("forwards native button props and bursts three SVG wedges on click", () => {
    const onClick = vi.fn();
    render(
      <SakugaButton variant="primary" className="w-full" aria-label="Next chapter" onClick={onClick}>
        Next
      </SakugaButton>,
    );

    const button = screen.getByRole("button", { name: "Next chapter" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveClass("w-full");
    expect(button).toHaveClass("bg-[#141417]");
    expect(button).not.toBeDisabled();

    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);

    const wedges = screen.getByTestId("sakuga-wedges");
    expect(wedges).toHaveAttribute("aria-hidden", "true");
    expect(wedges).toHaveAttribute("focusable", "false");
    expect(wedges.querySelectorAll("polygon")).toHaveLength(3);

    act(() => {
      vi.advanceTimersByTime(220);
    });
    expect(screen.queryByTestId("sakuga-wedges")).not.toBeInTheDocument();
  });

  it("keeps disabled buttons inert", () => {
    const onClick = vi.fn();
    render(
      <SakugaButton disabled onClick={onClick} aria-label="Next chapter">
        Next
      </SakugaButton>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Next chapter" }));
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.queryByTestId("sakuga-wedges")).not.toBeInTheDocument();
  });

  it("skips squash and wedges under prefers-reduced-motion: reduce", () => {
    mockMatchMedia(true);
    const onClick = vi.fn();
    render(
      <SakugaButton aria-label="Next chapter" onClick={onClick}>
        Next
      </SakugaButton>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Next chapter" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.queryByTestId("sakuga-wedges")).not.toBeInTheDocument();
  });

  it("clears a pending burst timer on unmount", () => {
    const clearTimeoutSpy = vi.spyOn(window, "clearTimeout");
    const { unmount } = render(<SakugaButton aria-label="Next chapter">Next</SakugaButton>);

    fireEvent.click(screen.getByRole("button", { name: "Next chapter" }));
    expect(screen.getByTestId("sakuga-wedges")).toBeInTheDocument();

    unmount();
    expect(clearTimeoutSpy).toHaveBeenCalled();
  });
});
