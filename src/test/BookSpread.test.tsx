import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "../App";
import { BookSpread } from "../components/book/BookSpread";
import { useChapterNavigation } from "../hooks/useChapterNavigation";

function ModalSuppressedHarness() {
  const nav = useChapterNavigation({ isModalOpen: true });
  return (
    <BookSpread
      activeChapter={nav.activeChapter}
      chapterIndex={nav.chapterIndex}
      direction={nav.direction}
      canGoPrev={nav.canGoPrev}
      canGoNext={nav.canGoNext}
      onSelectChapter={nav.goToChapter}
      onPrev={nav.goPrev}
      onNext={nav.goNext}
    >
      <p>Active: {nav.activeChapter}</p>
    </BookSpread>
  );
}

describe("BookSpread shell and chapter navigation", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "#overview");
  });

  it("renders static LeftSheet profile and chapter index with Overview active by default", () => {
    render(<App />);

    const aside = screen.getByRole("complementary", {
      name: /author profile and chapter index/i,
    });
    expect(within(aside).getByText("Farhan Husyen Ramadhan")).toBeInTheDocument();

    const portrait = within(aside).getByRole("img", { name: "Farhan Husyen Ramadhan" });
    expect(portrait).toHaveAttribute("width", "92");
    expect(portrait).toHaveAttribute("height", "92");

    const chapterNav = within(aside).getByRole("navigation", { name: "Chapters" });
    const overviewBtn = within(chapterNav).getByRole("button", { name: /overview/i });
    expect(overviewBtn).toHaveAttribute("aria-current", "page");
    expect(overviewBtn).toHaveAttribute("data-persona-blade", "true");
    expect(overviewBtn).toHaveAttribute("data-state", "active");

    expect(screen.getByRole("heading", { level: 1, name: "Overview" })).toBeInTheDocument();
  });

  it("mounts the Persona 5 blade index and a spine-hinged 3D page-turn stage", async () => {
    const user = userEvent.setup();
    render(<App />);

    const aside = screen.getByRole("complementary", {
      name: /author profile and chapter index/i,
    });
    const chapterNav = within(aside).getByRole("navigation", { name: "Chapters" });
    const blades = within(chapterNav).getAllByRole("button");

    expect(blades).toHaveLength(4);
    for (const blade of blades) {
      expect(blade).toHaveAttribute("data-persona-blade", "true");
    }

    const stage = screen.getByTestId("page-turn-stage");
    expect(stage).toHaveStyle({ perspective: "1800px" });
    expect(within(stage).getByTestId("right-sheet-scroll")).toBeInTheDocument();

    const leaf = screen.getByTestId("page-turn-leaf");
    expect(leaf).toHaveAttribute("data-chapter", "overview");
    expect(leaf).toHaveStyle({ transformOrigin: "left center" });
    expect(within(leaf).getByTestId("page-turn-fold")).toHaveAttribute("aria-hidden", "true");

    await user.click(within(chapterNav).getByRole("button", { name: /projects/i }));

    const leaves = screen.getAllByTestId("page-turn-leaf");
    expect(leaves.some((item) => item.getAttribute("data-chapter") === "projects")).toBe(true);
  });

  it("initializes from URL hash and falls back cleanly on invalid hash", () => {
    window.history.replaceState(null, "", "#tools");
    const { unmount } = render(<App />);

    expect(screen.getByRole("heading", { level: 1, name: "Tools" })).toBeInTheDocument();
    unmount();

    window.history.replaceState(null, "", "#nonexistent-chapter");
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: "Overview" })).toBeInTheDocument();
  });

  it("switches chapters via LeftSheet click while keeping LeftSheet profile static", async () => {
    const user = userEvent.setup();
    render(<App />);

    const aside = screen.getByRole("complementary", {
      name: /author profile and chapter index/i,
    });
    const profileHeading = within(aside).getByText("Farhan Husyen Ramadhan");
    const chapterNav = within(aside).getByRole("navigation", { name: "Chapters" });

    await user.click(within(chapterNav).getByRole("button", { name: /projects/i }));

    expect(screen.getByRole("heading", { level: 1, name: "Projects" })).toBeInTheDocument();
    expect(window.location.hash).toBe("#projects");
    expect(within(aside).getByText("Farhan Husyen Ramadhan")).toBe(profileHeading);
    expect(
      within(chapterNav).getByRole("button", { name: /projects/i }),
    ).toHaveAttribute("aria-current", "page");
  });

  it("enforces Prev/Next boundary disable states across Ch. 01 to Ch. 04", async () => {
    const user = userEvent.setup();
    render(<App />);

    const prevButton = screen.getByRole("button", { name: /previous chapter/i });
    const nextButton = screen.getByRole("button", { name: /next chapter/i });

    expect(prevButton).toBeDisabled();
    expect(nextButton).toBeEnabled();

    await user.click(nextButton);
    expect(screen.getByRole("heading", { level: 1, name: "Projects" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /previous chapter/i })).toBeEnabled();

    await user.click(screen.getByRole("button", { name: /next chapter/i }));
    expect(screen.getByRole("heading", { level: 1, name: "Tools" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next chapter/i }));
    expect(screen.getByRole("heading", { level: 1, name: "Contact" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /next chapter/i })).toBeDisabled();
  });

  it("supports keyboard shortcuts (ArrowRight, ArrowLeft, 1-4) and suppresses them when modal is open", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("heading", { level: 1, name: "Projects" })).toBeInTheDocument();

    await user.keyboard("4");
    expect(screen.getByRole("heading", { level: 1, name: "Contact" })).toBeInTheDocument();

    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("heading", { level: 1, name: "Tools" })).toBeInTheDocument();

    await user.keyboard("1");
    expect(screen.getByRole("heading", { level: 1, name: "Overview" })).toBeInTheDocument();
    unmount();

    window.history.replaceState(null, "", "#overview");
    render(<ModalSuppressedHarness />);

    await user.keyboard("{ArrowRight}");
    await user.keyboard("3");
    expect(screen.getByRole("heading", { level: 1, name: "Overview" })).toBeInTheDocument();
  });
});
