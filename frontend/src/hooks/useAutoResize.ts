import { useCallback, useLayoutEffect, useState, useRef } from "react";

type Options = {
  minHeight?: number;
  padding?: number; // extra node padding to include in returned minHeight
  observeContainer?: boolean; // whether to observe the textarea element itself (default true)
};

/**
 * useAutoResize
 * - ref: ref to a textarea (or any element with scrollHeight)
 * - returns { minNodeHeight, measure } where minNodeHeight = contentHeight + padding
 * - measure() sets textarea height (style.height) and returns computedMinHeight
 */
export function useAutoResize(
  ref: React.RefObject<HTMLElement | null>,
  options: Options = {}
) {
  const { minHeight = 60, padding = 36, observeContainer = true } = options;
  const [minNodeHeight, setMinNodeHeight] = useState(minHeight + padding);
  const rafRef = useRef<number | null>(null);

  const measure = useCallback(() => {
    const el = ref.current as HTMLElement | null;
    if (!el) return minNodeHeight;

    // cancel previous rAF
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    // schedule measurement in rAF to play nice with layout
    rafRef.current = requestAnimationFrame(() => {
      // only textarea-like elements need this boxSizing reset, but safe to set generally
      try {
        // @ts-ignore - HTMLTextAreaElement has style
        (el.style as CSSStyleDeclaration).boxSizing = "border-box";
      } catch {}

      // if it's a textarea, allow shrinking
      if ("scrollHeight" in el) {
        // @ts-ignore
        (el as HTMLTextAreaElement).style.height = "auto";
      }

      let contentHeight: number;

      if (el instanceof HTMLTextAreaElement) {
        el.style.height = "auto";
        contentHeight = Math.max(minHeight, el.scrollHeight);
        el.style.height = `${contentHeight}px`;
      } else {
        contentHeight = Math.max(minHeight, el.offsetHeight);
      }

      // set textarea height to content to prevent internal scroll
      if ("scrollHeight" in el) {
        // @ts-ignore
        (el as HTMLTextAreaElement).style.height = `${contentHeight}px`;
      }

      const computedMinHeight = contentHeight + padding;
      setMinNodeHeight((prev) =>
        prev === computedMinHeight ? prev : computedMinHeight
      );
    });

    // return current state (note: state will update next tick)
    return minNodeHeight;
  }, [ref, minHeight, padding, minNodeHeight]);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    const el = ref.current;
    if (!el) return;

    // measure initially
    measure();

    // observe size changes (e.g., font load, parent width change)
    let ro: ResizeObserver | null = null;
    if (observeContainer && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        measure();
      });
      ro.observe(el);
      // Also observe parent in case the container width changes and reflow affects textarea lines.
      if (el.parentElement) ro.observe(el.parentElement);
    }

    // fallback: window resize
    const onWin = () => measure();
    window.addEventListener("resize", onWin);

    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", onWin);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, measure]);

  return { minNodeHeight, measure };
}
