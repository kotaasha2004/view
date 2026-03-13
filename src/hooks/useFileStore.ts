import { useState, useCallback, useEffect } from 'react'
import { loadFiles, saveFiles, generateId } from '#/lib/storage'
import { DEFAULT_MARKDOWN } from '#/lib/default-content'
import type { FileData } from '#/lib/storage'

export type ViewMode = 'editor' | 'split' | 'preview'

export function useFileStore() {
  const [files, setFiles] = useState<FileData[]>(() => {
    const stored = loadFiles()
    if (stored.length > 0) return stored

    const now = Date.now()
    return [
      {
        id: generateId(),
        name: 'Welcome.md',
        content: DEFAULT_MARKDOWN,
        createdAt: now,
        updatedAt: now,
      },
    ]
  })

  const [activeFileId, setActiveFileId] = useState<string>(files[0]?.id ?? '')
  const [viewMode, setViewMode] = useState<ViewMode>('split')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // Persist to localStorage whenever files change
  useEffect(() => {
    saveFiles(files)
  }, [files])

  const activeFile = files.find((f) => f.id === activeFileId) ?? files[0]

  const addFile = useCallback(() => {
    const now = Date.now()
    const newFile: FileData = {
      id: generateId(),
      name: `Untitled-${files.length + 1}.md`,
      content: '',
      createdAt: now,
      updatedAt: now,
    }
    setFiles((prev) => [...prev, newFile])
    setActiveFileId(newFile.id)
  }, [files.length])

  const deleteFile = useCallback(
    (id: string) => {
      setFiles((prev) => {
        const next = prev.filter((f) => f.id !== id)
        if (next.length === 0) {
          const now = Date.now()
          const fallback: FileData = {
            id: generateId(),
            name: 'Untitled.md',
            content: '',
            createdAt: now,
            updatedAt: now,
          }
          setActiveFileId(fallback.id)
          return [fallback]
        }
        if (activeFileId === id) {
          setActiveFileId(next[0].id)
        }
        return next
      })
    },
    [activeFileId],
  )

  const renameFile = useCallback((id: string, name: string) => {
    setFiles((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, name, updatedAt: Date.now() } : f,
      ),
    )
  }, [])

  const updateContent = useCallback((id: string, content: string) => {
    setFiles((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, content, updatedAt: Date.now() } : f,
      ),
    )
  }, [])

  const importFile = useCallback((name: string, content: string) => {
    const now = Date.now()
    const newFile: FileData = {
      id: generateId(),
      name,
      content,
      createdAt: now,
      updatedAt: now,
    }
    setFiles((prev) => [...prev, newFile])
    setActiveFileId(newFile.id)
  }, [])

  const deleteAllFiles = useCallback(() => {
    const now = Date.now()
    const fallback: FileData = {
      id: generateId(),
      name: 'Untitled.md',
      content: '',
      createdAt: now,
      updatedAt: now,
    }
    setFiles([fallback])
    setActiveFileId(fallback.id)
  }, [])

  return {
    files,
    activeFile,
    activeFileId,
    viewMode,
    sidebarOpen,
    setActiveFileId,
    setViewMode,
    setSidebarOpen,
    addFile,
    deleteFile,
    renameFile,
    updateContent,
    importFile,
    deleteAllFiles,
  }
}
