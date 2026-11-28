import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type VfxKind = "page-turn" | "ink-slash" | "focus-burst";

export type VfxTrigger = {
  id: number;
  kind: VfxKind;
};

type ActionVfxContextValue = {
  activeVfx: VfxTrigger | null;
  triggerVfx: (kind: VfxKind) => void;
};

const VFX_DURATION_MS = 260;

const ActionVfxContext = createContext<ActionVfxContextValue>({
  activeVfx: null,
  triggerVfx: () => {},
});

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ActionVfxProvider({ children }: { children: ReactNode }) {
  const [activeVfx, setActiveVfx] = useState<VfxTrigger | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const counterRef = useRef(0);

  const clearExistingTimer = useCallback(() => {
    if (timeoutRef.current !== null && typeof window !== "undefined") {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const triggerVfx = useCallback(
    (kind: VfxKind) => {
      if (prefersReducedMotion()) {
        return;
      }

      clearExistingTimer();
      counterRef.current += 1;
      setActiveVfx({ id: counterRef.current, kind });

      if (typeof window !== "undefined") {
        timeoutRef.current = window.setTimeout(() => {
          setActiveVfx(null);
          timeoutRef.current = null;
        }, VFX_DURATION_MS);
      }
    },
    [clearExistingTimer],
  );

  useEffect(() => {
    return () => {
      clearExistingTimer();
    };
  }, [clearExistingTimer]);

  const value = useMemo(
    () => ({
      activeVfx,
      triggerVfx,
    }),
    [activeVfx, triggerVfx],
  );

  return createElement(ActionVfxContext.Provider, { value }, children);
}

export function useActionVfx(): ActionVfxContextValue {
  return useContext(ActionVfxContext);
}
