import type { Stats } from '#/hooks/useStats'
import { FileText, Type, AlignLeft, Clock } from 'lucide-react'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '#/components/ui/tooltip'

interface StatsBarProps {
  stats: Stats
}

export default function StatsBar({ stats }: StatsBarProps) {
  return (
    <TooltipProvider delayDuration={300}>
      <div className="editor-stats flex h-7 items-center gap-4 border-t border-border bg-muted/30 px-4 text-xs text-muted-foreground">
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="flex items-center gap-1.5 cursor-default">
              <AlignLeft className="h-3 w-3" />
              {stats.wordCount.toLocaleString()} words
            </span>
          </TooltipTrigger>
          <TooltipContent><p>Word count</p></TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <span className="flex items-center gap-1.5 cursor-default">
              <Type className="h-3 w-3" />
              {stats.charCount.toLocaleString()} chars
            </span>
          </TooltipTrigger>
          <TooltipContent><p>Character count</p></TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <span className="flex items-center gap-1.5 cursor-default">
              <FileText className="h-3 w-3" />
              {stats.lineCount.toLocaleString()} lines
            </span>
          </TooltipTrigger>
          <TooltipContent><p>Line count</p></TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <span className="flex items-center gap-1.5 cursor-default">
              <Clock className="h-3 w-3" />
              ~{stats.readTime} min read
            </span>
          </TooltipTrigger>
          <TooltipContent><p>Estimated read time</p></TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}
