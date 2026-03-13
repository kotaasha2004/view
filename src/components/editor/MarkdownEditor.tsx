import { useRef, useCallback, useEffect } from 'react'
import { ScrollArea } from '#/components/ui/scroll-area'

interface MarkdownEditorProps {
  content: string
  onChange: (content: string) => void
  /** Ref that will be attached to the ScrollArea viewport — the actual scrollable element */
  viewportRef?: React.RefObject<HTMLDivElement | null>
}

export default function MarkdownEditor({
  content,
  onChange,
  viewportRef,
}: MarkdownEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Auto-resize textarea to fit content so ScrollArea handles scrolling
  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return

    // Reset height to calculate correctly
    textarea.style.height = 'auto'
    // Set to scrollHeight
    textarea.style.height = `${textarea.scrollHeight}px`
  }, [content])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Tab') {
        e.preventDefault()
        const textarea = e.currentTarget
        const start = textarea.selectionStart
        const end = textarea.selectionEnd
        const value = textarea.value
        const newValue = value.substring(0, start) + '  ' + value.substring(end)
        onChange(newValue)
        // Restore cursor position after React re-renders
        requestAnimationFrame(() => {
          textarea.selectionStart = start + 2
          textarea.selectionEnd = start + 2
        })
      }
    },
    [onChange],
  )

  return (
    <div className="editor-pane relative flex h-full flex-col">
      <ScrollArea className="flex-1" viewportRef={viewportRef}>
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          className="editor-textarea min-h-full w-full resize-none overflow-hidden border-0 bg-transparent p-4 font-mono text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground"
          placeholder="Start writing markdown..."
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          style={{ height: 'auto' }}
        />
      </ScrollArea>
    </div>
  )
}
