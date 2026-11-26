import { useState } from "react";
import type { ChapterId, ProfileInfo } from "../../data";
import { DiagonalSplitPanel } from "../manga/DiagonalSplitPanel";
import { MangaPanel } from "../manga/MangaPanel";
import { NarrativeCaption } from "../manga/NarrativeCaption";

export type ContactChapterProps = {
  profile: ProfileInfo;
  onNavigateChapter: (chapter: ChapterId) => void;
};

type CopyState = "idle" | "copied" | "error";

export function ContactChapter({ profile, onNavigateChapter }: ContactChapterProps) {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const email = profile.links.email?.trim();

  const handleCopyEmail = async () => {
    if (!email) {
      return;
    }
    if (!navigator.clipboard?.writeText) {
      setCopyState("error");
      return;
    }
    try {
      await navigator.clipboard.writeText(email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <DiagonalSplitPanel
        slant="reverse"
        leftTone="paper"
        rightTone="ink"
        minHeightClass="md:min-h-[252px]"
        leftContent={
          <div className="flex flex-col gap-3">
            <p className="font-mono-meta text-[11px] font-semibold text-[#BE123C]">
              EPILOGUE // 終章
            </p>
            <h2 className="max-w-[30ch] font-display text-2xl font-bold leading-tight text-[#111113] sm:text-[28px]">
              Open to AI/ML, data analytics, and software engineering work.
            </h2>
            <NarrativeCaption variant="dialogue" tag="COLLABORATION">
              {profile.locationNote}. Reach out on LinkedIn or GitHub with the project or role you
              have in mind.
            </NarrativeCaption>
          </div>
        }
        rightContent={
          <div className="flex h-full flex-col justify-between gap-4 text-left md:text-right">
            <div>
              <p className="font-mono-meta text-[11px] font-semibold text-[#D4D4D8]">
                VOL. 01 // COLOPHON
              </p>
              <p className="mt-2 font-display text-xl font-bold leading-tight text-[#FFFFFF] md:ml-auto">
                {profile.name}
              </p>
              <p className="mt-1 font-mono-meta text-[10px] font-semibold leading-snug text-[#D4D4D8] md:ml-auto">
                AI · DATA · MACHINE LEARNING · SOFTWARE ENGINEERING
              </p>
            </div>
            <p className="max-w-[40ch] text-xs leading-[1.55] text-[#D4D4D8] md:ml-auto">
              The work in this volume covers drought early warning, credit risk, analytics
              dashboards, mobile assessment, and production APIs.
            </p>
            <p className="font-jp-marker text-2xl font-medium text-[#FFFFFF]">第04話</p>
          </div>
        }
      />

      <div className="grid gap-2.5 sm:grid-cols-2">
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[104px] flex-col justify-between gap-3 border-[1.5px] border-[#141417] bg-[#FFFFFF] p-4 transition-colors hover:border-[#BE123C] focus-visible:border-[#BE123C]"
        >
          <span className="flex items-center justify-between gap-2">
            <i className="ri-linkedin-box-fill text-2xl text-[#111113]" aria-hidden="true" />
            <span className="font-mono-meta text-[10px] font-semibold text-[#4A4A52]">
              EXTERNAL // 外部
            </span>
          </span>
          <span>
            <span className="block font-display text-lg font-bold leading-tight text-[#111113] group-hover:text-[#BE123C]">
              LinkedIn
            </span>
            <span className="mt-0.5 block text-xs leading-[1.5] text-[#4A4A52]">
              Professional profile and direct messages.
            </span>
          </span>
        </a>

        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[104px] flex-col justify-between gap-3 border-[1.5px] border-[#141417] bg-[#FFFFFF] p-4 transition-colors hover:border-[#BE123C] focus-visible:border-[#BE123C]"
        >
          <span className="flex items-center justify-between gap-2">
            <i className="ri-github-fill text-2xl text-[#111113]" aria-hidden="true" />
            <span className="font-mono-meta text-[10px] font-semibold text-[#4A4A52]">
              EXTERNAL // 外部
            </span>
          </span>
          <span>
            <span className="block font-display text-lg font-bold leading-tight text-[#111113] group-hover:text-[#BE123C]">
              GitHub
            </span>
            <span className="mt-0.5 block text-xs leading-[1.5] text-[#4A4A52]">
              Repositories for the projects in this volume.
            </span>
          </span>
        </a>
      </div>

      {email ? (
        <MangaPanel as="section" aria-label="Direct email" className="p-4">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <p className="font-mono-meta text-[10px] font-semibold tracking-wide text-[#4A4A52]">
                DIRECT EMAIL
              </p>
              <a
                href={`mailto:${email}`}
                className="mt-0.5 inline-block break-all font-display text-base font-bold text-[#111113] underline decoration-[#BE123C] decoration-2 underline-offset-4"
              >
                {email}
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center border border-[#141417] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#111113] transition-colors hover:bg-[#141417] hover:text-[#FFFFFF]"
            >
              {copyState === "copied" ? "Copied" : "Copy email"}
            </button>
          </div>
          <p aria-live="polite" className="mt-2 text-xs leading-[1.5] text-[#4A4A52]">
            {copyState === "copied"
              ? "Email copied to clipboard."
              : copyState === "error"
                ? "Copy failed. Use the mail link instead."
                : ""}
          </p>
        </MangaPanel>
      ) : (
        <NarrativeCaption tag="CONTACT NOTE" accentRule>
          No email address is published in this volume. LinkedIn and GitHub are the verified
          channels.
        </NarrativeCaption>
      )}

      <div className="flex flex-col gap-2.5 border-t-[1.5px] border-[#141417] pt-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono-meta text-[10px] font-semibold text-[#4A4A52]">
          {profile.name} // VOL. 01 COLOPHON
        </p>
        <button
          type="button"
          onClick={() => onNavigateChapter("overview")}
          className="inline-flex min-h-[44px] items-center justify-center border border-[#141417] bg-[#141417] px-3.5 py-2 font-mono-meta text-[11px] font-semibold text-[#FFFFFF] transition-colors hover:border-[#BE123C] hover:bg-[#BE123C]"
        >
          Back to Ch. 01: Overview
        </button>
      </div>
    </div>
  );
}
