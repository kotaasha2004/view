export interface FileData {
  id: string
  name: string
  content: string
  createdAt: number
  updatedAt: number
}

const STORAGE_KEY = 'markdown-viewer-files'

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function loadFiles(): FileData[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      return JSON.parse(raw) as FileData[]
    }
  } catch {
    // ignore
  }
  return []
}

export function saveFiles(files: FileData[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(files))
  } catch {
    // ignore
  }
}
