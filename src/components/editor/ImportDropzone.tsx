import { useCallback, useRef } from 'react'
import { Upload } from 'lucide-react'
import { Button } from '#/components/ui/button'

interface ImportDropzoneProps {
  onImport: (name: string, content: string) => void
}

export default function ImportDropzone({ onImport }: ImportDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFiles = useCallback(
    (fileList: FileList) => {
      Array.from(fileList).forEach((file) => {
        if (
          file.name.endsWith('.md') ||
          file.name.endsWith('.txt') ||
          file.name.endsWith('.markdown')
        ) {
          const reader = new FileReader()
          reader.onload = (e) => {
            const content = e.target?.result as string
            onImport(file.name, content)
          }
          reader.readAsText(file)
        }
      })
    },
    [onImport],
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      if (e.dataTransfer.files.length > 0) {
        handleFiles(e.dataTransfer.files)
      }
    },
    [handleFiles],
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }, [])

  return (
    <div
      className="import-dropzone m-2 flex flex-col items-center gap-2 rounded-lg border-2 border-dashed border-border/60 p-3 text-center transition-colors hover:border-primary/40 hover:bg-accent/30"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <Upload className="h-5 w-5 text-muted-foreground" />
      <p className="text-xs text-muted-foreground">
        Drop <code className="text-[0.7rem]">.md</code> files here
      </p>
      <Button
        variant="outline"
        size="sm"
        className="h-7 text-xs"
        onClick={() => inputRef.current?.click()}
      >
        Browse
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept=".md,.txt,.markdown"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files) handleFiles(e.target.files)
          e.target.value = ''
        }}
      />
    </div>
  )
}
