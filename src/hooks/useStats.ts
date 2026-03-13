import { useMemo } from 'react'

export interface Stats {
  wordCount: number
  charCount: number
  lineCount: number
  readTime: number
}

export function useStats(content: string): Stats {
  return useMemo(() => {
    const text = content.trim()
    if (!text) {
      return { wordCount: 0, charCount: 0, lineCount: 0, readTime: 0 }
    }

    const charCount = text.length
    const lineCount = text.split('\n').length
    const words = text.split(/\s+/).filter((w) => w.length > 0)
    const wordCount = words.length
    const readTime = Math.max(1, Math.ceil(wordCount / 200))

    return { wordCount, charCount, lineCount, readTime }
  }, [content])
}
