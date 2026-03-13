export const DEFAULT_MARKDOWN = `# Welcome to Markdown Viewer 👋

A powerful, client-side Markdown editor with **live preview**, syntax highlighting, and more.

---

## ✨ Features

- **Live Preview** — See your formatted output as you type
- **Syntax Highlighting** — Code blocks rendered with highlight.js
- **KaTeX Math** — Inline $E = mc^2$ and display math:

$$
\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}
$$

- **Mermaid Diagrams** — Flowcharts, sequence diagrams, and more
- **Dark Mode** — Toggle between light, dark, and auto themes
- **Multi-File Support** — Create and manage multiple documents
- **Import & Export** — Drag & drop \`.md\` files, export as PDF, HTML, or Markdown

---

## 📝 Markdown Examples

### Text Formatting

This is **bold**, this is *italic*, and this is ~~strikethrough~~.

> "The best way to predict the future is to create it." — Peter Drucker

### Code Blocks

\`\`\`javascript
function greet(name) {
  console.log(\`Hello, \${name}!\`);
  return { message: \`Welcome to Markdown Viewer\` };
}

greet("World");
\`\`\`

### Lists

1. First ordered item
2. Second ordered item
   - Unordered sub-item
   - Another sub-item
3. Third ordered item

### Task List

- [x] Set up the project
- [x] Build the editor
- [ ] Add more features
- [ ] Ship it! 🚀

### Tables

| Feature | Status | Priority |
|---------|--------|----------|
| Editor | ✅ Done | High |
| Preview | ✅ Done | High |
| Export | ✅ Done | Medium |
| Mermaid | ✅ Done | Medium |

### Mermaid Diagram

\`\`\`mermaid
graph LR
    A[Write Markdown] --> B[Live Preview]
    B --> C{Satisfied?}
    C -->|Yes| D[Export]
    C -->|No| A
    D --> E[PDF]
    D --> F[HTML]
    D --> G[.md]
\`\`\`

---

## 🚀 Getting Started

1. Start typing in the **editor** pane
2. Switch between **Editor**, **Split**, and **Preview** modes
3. Use the **sidebar** to manage multiple files
4. **Export** your work when ready

Happy writing! ✍️
`
