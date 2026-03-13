import { useEffect, useRef, useCallback } from "react";

/**
 * Sync scrolling between two ScrollArea viewport elements.
 * Refs should point directly at the viewport <div> (the actual scrollable element),
 * which is achieved by passing them as `viewportRef` to shadcn's <ScrollArea>.
 */
export function useSyncScroll(
  editorRef: React.RefObject<HTMLDivElement | null>,
  previewRef: React.RefObject<HTMLDivElement | null>,
  enabled: boolean,
) {
  const scrollingRef = useRef<"editor" | "preview" | null>(null);
  const rafRef = useRef<number | null>(null);

  const syncScroll = useCallback(
    (source: "editor" | "preview") => {
      if (!enabled) return;

      const sourceEl =
        source === "editor" ? editorRef.current : previewRef.current;
      const targetEl =
        source === "editor" ? previewRef.current : editorRef.current;

      if (!sourceEl || !targetEl) return;

      const scrollableHeight = sourceEl.scrollHeight - sourceEl.clientHeight;
      if (scrollableHeight <= 0) return;

      const scrollPercent = sourceEl.scrollTop / scrollableHeight;
      const targetScrollableHeight = targetEl.scrollHeight - targetEl.clientHeight;
      targetEl.scrollTop = scrollPercent * targetScrollableHeight;
    },
    [editorRef, previewRef, enabled],
  );

  useEffect(() => {
    if (!enabled) return;

    const editorEl = editorRef.current;
    const previewEl = previewRef.current;
    if (!editorEl || !previewEl) return;

    function handleEditorScroll() {
      if (scrollingRef.current === "preview") return;
      scrollingRef.current = "editor";

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        syncScroll("editor");
        setTimeout(() => {
          scrollingRef.current = null;
        }, 50);
      });
    }

    function handlePreviewScroll() {
      if (scrollingRef.current === "editor") return;
      scrollingRef.current = "preview";

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        syncScroll("preview");
        setTimeout(() => {
          scrollingRef.current = null;
        }, 50);
      });
    }

    editorEl.addEventListener("scroll", handleEditorScroll, { passive: true });
    previewEl.addEventListener("scroll", handlePreviewScroll, { passive: true });

    return () => {
      editorEl.removeEventListener("scroll", handleEditorScroll);
      previewEl.removeEventListener("scroll", handlePreviewScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [editorRef, previewRef, enabled, syncScroll]);
}
