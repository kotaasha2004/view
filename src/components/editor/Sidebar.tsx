import { useState } from 'react'
import { Plus, Trash2, X } from 'lucide-react'
import { Button } from '#/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '#/components/ui/dialog'
import { ScrollArea } from '#/components/ui/scroll-area'
import { Separator } from '#/components/ui/separator'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '#/components/ui/tooltip'
import FileItem from './FileItem'
import ImportDropzone from './ImportDropzone'
import type { FileData } from '#/lib/storage'

interface SidebarProps {
  files: FileData[]
  activeFileId: string
  isOpen: boolean
  onClose: () => void
  onSelectFile: (id: string) => void
  onAddFile: () => void
  onRenameFile: (id: string, name: string) => void
  onDeleteFile: (id: string) => void
  onDeleteAll: () => void
  onImportFile: (name: string, content: string) => void
}

export default function Sidebar({
  files,
  activeFileId,
  isOpen,
  onClose,
  onSelectFile,
  onAddFile,
  onRenameFile,
  onDeleteFile,
  onDeleteAll,
  onImportFile,
}: SidebarProps) {
  const [renameDialogOpen, setRenameDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deleteAllDialogOpen, setDeleteAllDialogOpen] = useState(false)
  const [targetFileId, setTargetFileId] = useState<string | null>(null)
  const [renameValue, setRenameValue] = useState('')

  function handleRenameClick(id: string) {
    const file = files.find((f) => f.id === id)
    if (file) {
      setTargetFileId(id)
      setRenameValue(file.name)
      setRenameDialogOpen(true)
    }
  }

  function handleRenameSubmit() {
    if (targetFileId && renameValue.trim()) {
      onRenameFile(targetFileId, renameValue.trim())
    }
    setRenameDialogOpen(false)
    setTargetFileId(null)
  }

  function handleDeleteClick(id: string) {
    setTargetFileId(id)
    setDeleteDialogOpen(true)
  }

  function handleDeleteConfirm() {
    if (targetFileId) {
      onDeleteFile(targetFileId)
    }
    setDeleteDialogOpen(false)
    setTargetFileId(null)
  }

  function handleDeleteAllConfirm() {
    onDeleteAll()
    setDeleteAllDialogOpen(false)
  }

  const targetFile = files.find((f) => f.id === targetFileId)

  return (
    <TooltipProvider delayDuration={300}>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`editor-sidebar fixed left-0 top-0 z-50 flex h-full w-64 flex-col border-r border-border bg-background transition-transform duration-200 ease-out lg:relative lg:z-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex h-12 items-center justify-between border-b border-border px-3">
          <h2 className="text-sm font-semibold text-foreground">Files</h2>
          <div className="flex items-center gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-muted-foreground hover:text-foreground"
                  onClick={onAddFile}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent><p>New file</p></TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-muted-foreground hover:text-destructive"
                  onClick={() => setDeleteAllDialogOpen(true)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent><p>Delete all files</p></TooltipContent>
            </Tooltip>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-foreground lg:hidden"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* File list */}
        <ScrollArea className="flex-1 px-2 py-2">
          <div className="space-y-0.5">
            {files.map((file) => (
              <FileItem
                key={file.id}
                name={file.name}
                isActive={file.id === activeFileId}
                onClick={() => onSelectFile(file.id)}
                onRename={() => handleRenameClick(file.id)}
                onDelete={() => handleDeleteClick(file.id)}
              />
            ))}
          </div>
        </ScrollArea>

        <Separator />

        {/* Import zone */}
        <ImportDropzone onImport={onImportFile} />
      </aside>

      {/* Rename Dialog */}
      <Dialog open={renameDialogOpen} onOpenChange={setRenameDialogOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Rename file</DialogTitle>
            <DialogDescription>
              Enter a new name for the file.
            </DialogDescription>
          </DialogHeader>
          <input
            type="text"
            value={renameValue}
            onChange={(e) => setRenameValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleRenameSubmit()
            }}
            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            autoFocus
          />
          <DialogFooter>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setRenameDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button size="sm" onClick={handleRenameSubmit}>
              Rename
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete single file Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete file</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete{' '}
              <strong>{targetFile?.name}</strong>? This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setDeleteDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleDeleteConfirm}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete all files Dialog */}
      <Dialog open={deleteAllDialogOpen} onOpenChange={setDeleteAllDialogOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete all files</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete all files? This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setDeleteAllDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleDeleteAllConfirm}
            >
              Delete All
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </TooltipProvider>
  )
}
