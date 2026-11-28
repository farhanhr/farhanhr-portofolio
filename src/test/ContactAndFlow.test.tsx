import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../App";
import { ContactChapter } from "../components/chapters/ContactChapter";
import { PROFILE, TOOLS, type ProfileInfo } from "../data";

const PROFILE_WITH_EMAIL: ProfileInfo = {
  ...PROFILE,
  links: {
    ...PROFILE.links,
    email: "farhan@example.com",
  },
};

afterEach(() => {
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: undefined,
  });
});

describe("ContactChapter verified channels", () => {
  it("renders data-focused copy and verified channels without a fabricated email", () => {
    render(<ContactChapter profile={PROFILE} onNavigateChapter={vi.fn()} />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Open to Data Analytics, Data Science, and Machine Learning work/i,
      }),
    ).toBeInTheDocument();

    const copy = document.body.textContent ?? "";
    expect(copy).toMatch(/Data Analytics, Data Science, and Machine Learning/i);
    expect(copy).not.toMatch(/software engineering/i);
    expect(copy).not.toMatch(/production APIs/i);

    expect(screen.getByRole("link", { name: /LinkedIn/i })).toHaveAttribute(
      "href",
      "https://linkedin.com/in/farhanhram",
    );
    expect(screen.getByRole("link", { name: /GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/farhanhr",
    );

    expect(document.querySelector('a[href^="mailto:"]')).toBeNull();
    expect(screen.queryByRole("button", { name: /Copy email/i })).not.toBeInTheDocument();
    expect(
      screen.getByText(/No email address is published in this volume/i),
    ).toBeInTheDocument();
  });

  it("renders the conditional email slot and copies the configured address with feedback", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(<ContactChapter profile={PROFILE_WITH_EMAIL} onNavigateChapter={vi.fn()} />);

    expect(screen.getByRole("link", { name: "farhan@example.com" })).toHaveAttribute(
      "href",
      "mailto:farhan@example.com",
    );

    await user.click(screen.getByRole("button", { name: "Copy email" }));

    expect(writeText).toHaveBeenCalledWith("farhan@example.com");
    expect(screen.getByText("Email copied to clipboard.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
  });

  it("reports a failed copy without hiding the mailto fallback", async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
    });

    render(<ContactChapter profile={PROFILE_WITH_EMAIL} onNavigateChapter={vi.fn()} />);
    await user.click(screen.getByRole("button", { name: "Copy email" }));

    expect(screen.getByText("Copy failed. Use the mail link instead.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "farhan@example.com" })).toBeInTheDocument();
  });

  it("returns to the overview chapter from the colophon strip", async () => {
    const user = userEvent.setup();
    const onNavigateChapter = vi.fn();

    render(<ContactChapter profile={PROFILE} onNavigateChapter={onNavigateChapter} />);
    await user.click(screen.getByRole("button", { name: "Back to Ch. 01: Overview" }));

    expect(onNavigateChapter).toHaveBeenCalledWith("overview");
  });
});

describe("full four-chapter flow", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "#overview");
  });

  it("moves through Ch. 01, Ch. 02 with a modal, Ch. 03, Ch. 04, and back to Ch. 01", async () => {
    const user = userEvent.setup();
    render(<App />);

    const chapterNav = screen.getByRole("navigation", { name: "Chapters" });
    expect(screen.getByRole("heading", { level: 1, name: "Overview" })).toBeInTheDocument();

    await user.click(within(chapterNav).getByRole("button", { name: /projects/i }));
    expect(screen.getByRole("heading", { level: 1, name: "Projects" })).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", {
        name: /Open project details: Terralitik - Java Drought Risk EWS/i,
      }),
    );
    expect(
      screen.getByRole("dialog", { name: /Terralitik - Java Drought Risk EWS/i }),
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(within(chapterNav).getByRole("button", { name: /tools/i }));
    expect(screen.getByRole("heading", { level: 1, name: "Tools" })).toBeInTheDocument();
    const toolStack = screen.getByRole("region", { name: "Tool stack" });
    expect(within(toolStack).getAllByTestId(/^tool-icon-/)).toHaveLength(TOOLS.length);

    await user.click(within(chapterNav).getByRole("button", { name: /contact/i }));
    expect(screen.getByRole("heading", { level: 1, name: "Contact" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Open to Data Analytics, Data Science, and Machine Learning work/i,
      }),
    ).toBeInTheDocument();

    const chapterContent = screen.getByRole("main");
    expect(within(chapterContent).getByRole("link", { name: /LinkedIn/i })).toHaveAttribute(
      "href",
      "https://linkedin.com/in/farhanhram",
    );
    expect(within(chapterContent).getByRole("link", { name: /GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/farhanhr",
    );

    await user.click(screen.getByRole("button", { name: "Back to Ch. 01: Overview" }));
    expect(screen.getByRole("heading", { level: 1, name: "Overview" })).toBeInTheDocument();
    expect(window.location.hash).toBe("#overview");
  });
});
