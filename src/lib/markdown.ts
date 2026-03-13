import { Marked } from "marked";
import DOMPurify from "dompurify";
import hljs from "highlight.js";
import katex from "katex";

/**
 * Render KaTeX math expressions before marked processes markdown.
 * Handles both display math ($$...$$) and inline math ($...$).
 */
function preprocessKaTeX(md: string): string {
  // Display math: $$...$$
  md = md.replace(/\$\$([\s\S]+?)\$\$/g, (_match, tex: string) => {
    try {
      return katex.renderToString(tex.trim(), {
        displayMode: true,
        throwOnError: false,
      });
    } catch {
      return `<pre class="katex-error">${tex}</pre>`;
    }
  });

  // Inline math: $...$ (but not inside code blocks or double-dollar)
  md = md.replace(/(?<!\$)\$(?!\$)([^\$\n]+?)\$(?!\$)/g, (_match, tex: string) => {
    try {
      return katex.renderToString(tex.trim(), {
        displayMode: false,
        throwOnError: false,
      });
    } catch {
      return `<code class="katex-error">${tex}</code>`;
    }
  });

  return md;
}

/**
 * Create a configured Marked instance with syntax highlighting
 * and Mermaid diagram support.
 */
function createMarkedInstance(): Marked {
  const marked = new Marked();

  marked.setOptions({
    gfm: true,
    breaks: false,
  });

  // Custom renderer for code blocks
  const renderer = {
    code({ text, lang }: { text: string; lang?: string | null }) {
      // Mermaid diagrams — render as a special div
      if (lang === "mermaid") {
        return `<div class="mermaid">${text}</div>`;
      }

      // Syntax highlighting with highlight.js
      let highlighted: string;
      if (lang && hljs.getLanguage(lang)) {
        try {
          highlighted = hljs.highlight(text, { language: lang }).value;
        } catch {
          highlighted = hljs.highlightAuto(text).value;
        }
      } else {
        highlighted = hljs.highlightAuto(text).value;
      }

      const langLabel = lang ? ` data-lang="${lang}"` : "";
      return `<pre><code class="hljs language-${lang || "plaintext"}"${langLabel}>${highlighted}</code></pre>`;
    },
  };

  marked.use({ renderer });

  return marked;
}

// Singleton instance
const markedInstance = createMarkedInstance();

/**
 * DOMPurify configuration — allow KaTeX and Mermaid elements.
 */
const PURIFY_CONFIG: DOMPurify.Config = {
  ADD_TAGS: [
    "semantics",
    "mrow",
    "mi",
    "mo",
    "mn",
    "msup",
    "msub",
    "mfrac",
    "munder",
    "mover",
    "munderover",
    "msqrt",
    "mroot",
    "mtable",
    "mtr",
    "mtd",
    "mspace",
    "mtext",
    "annotation",
    "math",
  ],
  ADD_ATTR: [
    "xmlns",
    "mathvariant",
    "encoding",
    "fence",
    "stretchy",
    "symmetric",
    "lspace",
    "rspace",
    "data-lang",
    "aria-hidden",
    "focusable",
    "role",
    "style",
    "width",
    "height",
    "viewBox",
    "class",
    "d",
    "fill",
    "stroke",
  ],
};

/**
 * Parse markdown content to sanitized HTML.
 * Pipeline: KaTeX preprocessing → marked parsing → DOMPurify sanitization.
 */
export function parseMarkdown(content: string): string {
  if (!content.trim()) {
    return '<p class="text-muted-foreground italic">Start writing markdown...</p>';
  }

  // Step 1: Preprocess KaTeX math expressions
  const preprocessed = preprocessKaTeX(content);

  // Step 2: Parse markdown to HTML with marked
  const rawHtml = markedInstance.parse(preprocessed) as string;

  // Step 3: Sanitize with DOMPurify
  const cleanHtml = DOMPurify.sanitize(rawHtml, PURIFY_CONFIG);

  return cleanHtml;
}
