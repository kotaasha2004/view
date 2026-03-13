import { useRef } from 'react'
import MarkdownEditor from './MarkdownEditor'
import MarkdownPreview from './MarkdownPreview'
import { useSyncScroll } from '@/hooks/useSyncScroll'

interface SplitViewProps {
  content: string
  html: string
  onChange: (content: string) => void
  previewRef?: React.RefObject<HTMLDivElement | null>
}

export default function SplitView({
  content,
  html,
  onChange,
  previewRef,
}: SplitViewProps) {
  // These refs point directly at the ScrollArea viewport (the actual scrollable div)
  const editorViewportRef = useRef<HTMLDivElement>(null)
  const previewViewportRef = useRef<HTMLDivElement>(null)

  // Sync scroll between the two viewports
  useSyncScroll(editorViewportRef, previewViewportRef, true)

  return (
    <div className="split-view grid h-full grid-cols-2">
      <div className="relative h-full overflow-hidden border-r border-border">
        <MarkdownEditor
          content={content}
          onChange={onChange}
          viewportRef={editorViewportRef}
        />
      </div>
      <div className="relative h-full overflow-hidden">
        <MarkdownPreview
          html={html}
          viewportRef={previewViewportRef}
          previewRef={previewRef}
        />
      </div>
    </div>
  )
}
