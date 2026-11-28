import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/cn";

export type SakugaButtonVariant = "primary" | "secondary" | "ghost";

export type SakugaButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: SakugaButtonVariant;
  children: ReactNode;
};

const VARIANT_CLASSES: Record<SakugaButtonVariant, string> = {
  primary:
    "border-[#141417] bg-[#141417] text-[#FFFFFF] enabled:hover:border-[#BE123C] enabled:hover:bg-[#BE123C]",
  secondary:
    "border-[#141417] bg-[#FFFFFF] text-[#111113] enabled:hover:bg-[#141417] enabled:hover:text-[#FFFFFF]",
  ghost:
    "border-transparent bg-transparent text-[#111113] enabled:hover:border-[#141417] enabled:hover:bg-[#FFFFFF]",
};

const BURST_DURATION_MS = 220;

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function SakugaButton({
  variant = "secondary",
  children,
  className,
  onClick,
  disabled = false,
  type = "button",
  ...rest
}: SakugaButtonProps) {
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const [burstKey, setBurstKey] = useState(0);
  const timerRef = useRef<number | null>(null);

  const clearBurstTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearBurstTimer, [clearBurstTimer]);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") {
      return;
    }
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => setReducedMotion(query.matches);
    query.addEventListener?.("change", handleChange);
    return () => query.removeEventListener?.("change", handleChange);
  }, []);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);

    if (disabled || event.defaultPrevented || reducedMotion) {
      return;
    }

    clearBurstTimer();
    setBurstKey((key) => key + 1);
    timerRef.current = window.setTimeout(() => {
      setBurstKey(0);
      timerRef.current = null;
    }, BURST_DURATION_MS);
  };

  return (
    <button
      {...rest}
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        "relative inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[2px] border px-3.5 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45",
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      <motion.span
        className="pointer-events-none inline-flex min-w-0 items-center justify-center gap-1.5"
        whileTap={reducedMotion ? undefined : { scaleX: 1.05, scaleY: 0.92 }}
        transition={{ type: "spring", stiffness: 520, damping: 18, mass: 0.6 }}
      >
        {children}
      </motion.span>

      {burstKey > 0 && (
        <svg
          key={burstKey}
          aria-hidden="true"
          focusable="false"
          data-testid="sakuga-wedges"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -inset-1.5 z-20 overflow-visible"
        >
          <polygon
            points="0,0 15,0 0,15"
            fill="#BE123C"
            className="sakuga-wedge"
            style={{ "--wedge-x": "-7px", "--wedge-y": "-7px" } as CSSProperties}
          />
          <polygon
            points="100,0 100,15 85,0"
            fill="#141417"
            className="sakuga-wedge"
            style={{ "--wedge-x": "7px", "--wedge-y": "-7px" } as CSSProperties}
          />
          <polygon
            points="100,100 100,85 85,100"
            fill="#BE123C"
            className="sakuga-wedge"
            style={{ "--wedge-x": "7px", "--wedge-y": "7px" } as CSSProperties}
          />
        </svg>
      )}
    </button>
  );
}
