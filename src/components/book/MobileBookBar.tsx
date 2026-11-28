import { CHAPTERS, type ChapterId, type ProfileInfo } from "../../data";
import { resolvePublicAsset } from "../../lib/asset";
import { cn } from "../../lib/cn";

export type MobileBookBarProps = {
  profile: ProfileInfo;
  activeChapter: ChapterId;
  onSelectChapter: (id: ChapterId) => void;
};

export function MobileBookBar({
  profile,
  activeChapter,
  onSelectChapter,
}: MobileBookBarProps) {
  return (
    <div className="lg:hidden border-b-[1.5px] border-[#141417] bg-[#FFFFFF]">
      <div className="px-4 py-3 flex items-center justify-between gap-3 border-b border-[#141417]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="shrink-0 border border-[#141417] rounded-[2px] overflow-hidden bg-[#FAF9F6]">
            <img
              src={resolvePublicAsset(profile.portrait)}
              alt={profile.name}
              width={44}
              height={44}
              loading="eager"
              fetchPriority="high"
              className="w-11 h-11 object-cover block"
            />
          </div>

          <div className="min-w-0">
            <p className="font-display text-sm font-bold leading-tight text-[#111113] truncate">
              {profile.name}
            </p>
            <p className="font-mono-meta text-[11px] text-[#4A4A52] truncate">
              Data · Analytics · ML
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="w-11 h-11 inline-flex items-center justify-center border border-[#141417] rounded-[2px] bg-[#FFFFFF] text-[#111113] hover:bg-[#141417] hover:text-[#FFFFFF] transition-colors"
          >
            <i className="ri-github-fill text-lg" aria-hidden="true" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="w-11 h-11 inline-flex items-center justify-center border border-[#141417] rounded-[2px] bg-[#FFFFFF] text-[#111113] hover:bg-[#BE123C] hover:border-[#BE123C] hover:text-[#FFFFFF] transition-colors"
          >
            <i className="ri-linkedin-box-fill text-lg" aria-hidden="true" />
          </a>
        </div>
      </div>

      <nav
        aria-label="Mobile chapter navigation"
        className="bg-[#FAF9F6] px-3 py-2 overflow-x-auto"
      >
        <div className="flex items-center gap-2 min-w-max">
          {CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeChapter;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onSelectChapter(chapter.id)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "min-h-[44px] px-3 py-2 border rounded-[2px] inline-flex items-center gap-2 text-xs font-semibold transition-colors whitespace-nowrap",
                  isActive
                    ? "bg-[#BE123C] border-[#BE123C] text-[#FFFFFF]"
                    : "bg-[#FFFFFF] border-[#141417] text-[#111113] hover:bg-[#141417] hover:text-[#FFFFFF]",
                )}
              >
                <span className="font-mono-meta text-[11px]">{chapter.number}</span>
                <span className="font-display">{chapter.title}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
