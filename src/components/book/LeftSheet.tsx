import { CHAPTERS, type ChapterId, type ProfileInfo } from "../../data";
import { resolvePublicAsset } from "../../lib/asset";
import { cn } from "../../lib/cn";

export type LeftSheetProps = {
  profile: ProfileInfo;
  activeChapter: ChapterId;
  onSelectChapter: (id: ChapterId) => void;
};

export function LeftSheet({ profile, activeChapter, onSelectChapter }: LeftSheetProps) {
  return (
    <aside
      aria-label="Author profile and chapter index"
      className="relative hidden lg:flex lg:flex-col lg:justify-between bg-[#FAF9F6] p-5 xl:p-6 lg:sticky lg:top-5 lg:self-start lg:min-h-[720px]"
    >
      {/* Paper crease depth next to center binding */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[18px] spine-fold-left"
      />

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

        {/* Zone 2: Static Chapter Index Panel */}
        <section
          aria-label="Chapter index"
          className="bg-[#FFFFFF] border-[1.5px] border-[#141417] rounded-[2px] flex flex-col"
        >
          <div className="flex items-center justify-between border-b border-[#141417] px-3.5 py-2">
            <span className="font-mono-meta text-[11px] font-semibold tracking-wide text-[#111113]">
              CHAPTER INDEX
            </span>
            <span className="font-jp-marker text-xs font-medium text-[#4A4A52]">目次</span>
          </div>

          <nav aria-label="Chapters" className="flex flex-col divide-y divide-[#141417]">
            {CHAPTERS.map((chapter) => {
              const isActive = chapter.id === activeChapter;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => onSelectChapter(chapter.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group relative w-full min-h-[52px] px-3.5 py-2.5 text-left flex items-center justify-between gap-3 transition-colors",
                    isActive
                      ? "bg-[#FAF9F6] text-[#111113]"
                      : "bg-[#FFFFFF] text-[#111113] hover:bg-[#FAF9F6]",
                  )}
                >
                  {/* Active crimson edge signals current chapter */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-y-0 left-0 w-[4px] transition-colors",
                      isActive ? "bg-[#BE123C]" : "bg-transparent group-hover:bg-[#141417]",
                    )}
                  />

                  <span className="flex items-center gap-3 min-w-0 pl-1.5">
                    <span
                      className={cn(
                        "font-mono-meta text-xs font-semibold px-1.5 py-0.5 border rounded-[2px] shrink-0 transition-colors",
                        isActive
                          ? "bg-[#141417] text-[#FFFFFF] border-[#141417]"
                          : "bg-[#FFFFFF] text-[#4A4A52] border-[#141417]",
                      )}
                    >
                      {chapter.number}
                    </span>

                    <span className="min-w-0">
                      <span className="block font-display text-sm font-bold leading-tight text-[#111113]">
                        {chapter.title}
                      </span>
                      <span className="block text-[11px] leading-snug text-[#4A4A52] truncate">
                        {chapter.subtitle}
                      </span>
                    </span>
                  </span>

                  <span
                    className={cn(
                      "font-jp-marker text-xs font-medium shrink-0",
                      isActive ? "text-[#BE123C]" : "text-[#4A4A52]",
                    )}
                  >
                    {chapter.jpLabel}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="border-t border-[#141417] px-3.5 py-2 bg-[#FAF9F6] flex items-center justify-between font-mono-meta text-[11px] text-[#4A4A52]">
            <span>Shortcuts: 1-4</span>
            <span>Turn: Left / Right</span>
          </div>
        </section>
      </div>
    </aside>
  );
}
