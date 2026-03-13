import { useEffect, useRef } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import mermaid from "mermaid";

// Initialize mermaid once
let mermaidInitialized = false;

function initMermaid(isDark: boolean) {
  mermaid.initialize({
    startOnLoad: false,
    theme: isDark ? "dark" : "default",
    securityLevel: "loose",
    fontFamily: "inherit",
  });
  mermaidInitialized = true;
}

interface MarkdownPreviewProps {
  html: string;
  /** Ref to the ScrollArea viewport — the actual scrollable element */
  viewportRef?: React.RefObject<HTMLDivElement | null>;
  previewRef?: React.RefObject<HTMLDivElement | null>;
}

export default function MarkdownPreview({
  html,
  viewportRef,
  previewRef,
}: MarkdownPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const actualPreviewRef = previewRef ?? containerRef;

  // Render Mermaid diagrams after HTML is injected
  useEffect(() => {
    const container = actualPreviewRef.current;
    if (!container) return;

    const mermaidDivs = container.querySelectorAll("div.mermaid");
    if (mermaidDivs.length === 0) return;

    const isDark = document.documentElement.classList.contains("dark");

    if (!mermaidInitialized) {
      initMermaid(isDark);
    }

    // Reset mermaid divs so they can be re-rendered
    mermaidDivs.forEach((div) => {
      div.removeAttribute("data-processed");
    });

    // Run mermaid on the container
    mermaid
      .run({ nodes: Array.from(mermaidDivs) as HTMLElement[] })
      .catch(() => {
        // Silently handle mermaid rendering errors
      });
  }, [html, actualPreviewRef]);

  return (
    <div className="preview-pane relative flex h-full flex-col">
      <ScrollArea className="flex-1" viewportRef={viewportRef}>
        <div
          ref={actualPreviewRef}
          className="prose prose-sm dark:prose-invert max-w-none p-6 prose-headings:text-foreground prose-p:text-foreground/90 prose-a:text-primary prose-strong:text-foreground prose-code:text-foreground prose-pre:bg-muted/50 prose-pre:border prose-pre:border-border"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </ScrollArea>
    </div>
  );
}
