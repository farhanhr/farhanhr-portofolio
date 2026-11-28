import { useActionVfx, type VfxTrigger } from "../../hooks/useActionVfx";

export type ActionVfxOverlayProps = {
  vfx?: VfxTrigger | null;
};

export function ActionVfxOverlay({ vfx }: ActionVfxOverlayProps) {
  const { activeVfx } = useActionVfx();
  const currentVfx = vfx !== undefined ? vfx : activeVfx;

  if (!currentVfx) {
    return null;
  }

  return (
    <div
      key={currentVfx.id}
      aria-hidden="true"
      data-testid="action-vfx-overlay"
      data-vfx-kind={currentVfx.kind}
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden animate-manga-vfx"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        {currentVfx.kind === "page-turn" && (
          <>
            <line
              x1="84"
              y1="2"
              x2="98"
              y2="12"
              stroke="#141417"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="88"
              y1="6"
              x2="98"
              y2="14"
              stroke="#BE123C"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
          </>
        )}

        {currentVfx.kind === "ink-slash" && (
          <>
            <line
              x1="72"
              y1="4"
              x2="97"
              y2="24"
              stroke="#BE123C"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="78"
              y1="3"
              x2="98"
              y2="19"
              stroke="#141417"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </>
        )}

        {currentVfx.kind === "focus-burst" && (
          <>
            <polyline
              points="93,4 98,4 98,11"
              fill="none"
              stroke="#BE123C"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="2,89 2,96 7,96"
              fill="none"
              stroke="#141417"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </>
        )}
      </svg>
    </div>
  );
}
