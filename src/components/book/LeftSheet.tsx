import { CHAPTERS, type ChapterId, type ProfileInfo } from "../../data";
import { resolvePublicAsset } from "../../lib/asset";
import { cn } from "../../lib/cn";
import { MangaBackdropVectors } from "../manga/MangaBackdropVectors";

export type LeftSheetProps = {
  profile: ProfileInfo;
  activeChapter: ChapterId;
  onSelectChapter: (id: ChapterId) => void;
};

export function LeftSheet({ profile, activeChapter, onSelectChapter }: LeftSheetProps) {
  return (
    <aside
      aria-label="Author profile and chapter index"
      className="relative hidden min-w-0 lg:flex lg:flex-col lg:justify-between lg:h-full lg:overflow-hidden bg-[#FAF9F6] p-5 xl:p-6"
    >
      {/* Paper crease depth next to center binding */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[18px] spine-fold-left"
      />
      <MangaBackdropVectors variant="left" />

      <div className="relative z-10 flex flex-col gap-3">
        {/* Zone 1: Static Profile Panel */}
        <section
          aria-label="Profile"
          className="bg-[#FFFFFF] border-[1.5px] border-[#141417] rounded-[2px] flex flex-col"
        >
          <div className="flex items-center justify-between border-b border-[#141417] px-3.5 py-2 font-mono-meta text-[11px] font-semibold tracking-wide text-[#4A4A52]">
            <span>VOL. 01 // PORTFOLIO</span>
            <span className="font-jp-marker text-[#111113]">著者紹介</span>
          </div>

          <div className="p-4 flex flex-col gap-3.5">
            <div className="flex items-start gap-3.5">
              <div className="shrink-0 border-[1.5px] border-[#141417] rounded-[2px] bg-[#FAF9F6] overflow-hidden">
                <img
                  src={resolvePublicAsset(profile.portrait)}
                  alt={profile.name}
                  width={92}
                  height={92}
                  loading="eager"
                  fetchPriority="high"
                  className="w-[92px] h-[92px] object-cover block"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-display text-[20px] leading-tight font-bold text-[#111113]">
                  {profile.name}
                </p>
                <p className="mt-1.5 font-mono-meta text-[11px] font-semibold leading-snug text-[#4A4A52]">
                  {profile.headline}
                </p>
              </div>
            </div>

            <p className="text-[13px] leading-[1.55] text-[#4A4A52]">{profile.bio}</p>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 border border-[#141417] rounded-[2px] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#111113] transition-colors hover:bg-[#141417] hover:text-[#FFFFFF]"
              >
                <i className="ri-github-fill text-base" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 border border-[#141417] rounded-[2px] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#111113] transition-colors hover:bg-[#BE123C] hover:border-[#BE123C] hover:text-[#FFFFFF]"
              >
                <i className="ri-linkedin-box-fill text-base" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>

        {/* Zone 2: Static Persona 5 chapter index */}
        <section
          aria-label="Chapter index"
          className="relative flex flex-col overflow-hidden rounded-[2px] border-[1.5px] border-[#141417] bg-[#FFFFFF]"
        >
          <div className="flex items-stretch justify-between border-b-[1.5px] border-[#141417] bg-[#141417]">
            <span className="px-3.5 py-2 font-mono-meta text-[11px] font-semibold tracking-wide text-[#FFFFFF]">
              CHAPTER INDEX
            </span>
            <span className="inline-flex items-center bg-[#BE123C] px-2.5 font-jp-marker text-xs font-medium text-[#FFFFFF]">
              目次
            </span>
          </div>

          <nav aria-label="Chapters" className="flex flex-col gap-2 px-3 py-3">
            {CHAPTERS.map((chapter, index) => {
              const isActive = chapter.id === activeChapter;
              return (
                <div
                  key={chapter.id}
                  className={cn(
                    "group relative",
                    index % 2 === 0 ? "-rotate-[1.5deg]" : "rotate-[1deg]",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "persona-blade absolute inset-0 transition-transform duration-200",
                      isActive
                        ? "translate-x-1.5 translate-y-1 bg-[#111113]"
                        : "translate-x-1 translate-y-0.5 bg-[#BE123C] group-hover:translate-x-1.5 group-hover:translate-y-1",
                    )}
                  />

                  <button
                    type="button"
                    onClick={() => onSelectChapter(chapter.id)}
                    aria-current={isActive ? "page" : undefined}
                    aria-label={`Chapter ${chapter.number}: ${chapter.title}`}
                    data-persona-blade="true"
                    data-state={isActive ? "active" : "resting"}
                    className={cn(
                      "persona-blade relative flex min-h-[54px] w-full items-center gap-3 px-3 py-2 text-left transition-[transform,background-color] duration-200 focus-visible:outline-[#FFFFFF]",
                      isActive
                        ? "translate-x-1 bg-[#BE123C]"
                        : "bg-[#111113] group-hover:translate-x-1 group-hover:bg-[#141417]",
                    )}
                  >
                    <span
                      className={cn(
                        "inline-flex h-7 min-w-7 shrink-0 items-center justify-center border px-1 font-mono-meta text-[11px] font-semibold",
                        isActive
                          ? "border-[#FFFFFF] bg-[#111113] text-[#FFFFFF]"
                          : "border-[#FFFFFF] bg-[#FFFFFF] text-[#111113]",
                      )}
                    >
                      {chapter.number}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-[15px] font-bold leading-tight text-[#FFFFFF]">
                        {chapter.title}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 block font-jp-marker text-[10px] font-medium leading-none",
                          isActive ? "text-[#FFFFFF]" : "text-[#D4D4D8]",
                        )}
                      >
                        {chapter.jpLabel}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className="h-5 w-1.5 shrink-0 bg-[#FFFFFF]"
                      style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
                    />
                  </button>
                </div>
              );
            })}
          </nav>
        </section>
      </div>
    </aside>
  );
}
