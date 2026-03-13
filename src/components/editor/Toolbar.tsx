import {
  PanelLeft,
  Code2,
  Columns2,
  Eye,
  Sun,
  Moon,
  Monitor,
  Clock,
  AlignLeft,
  Type,
  Download,
  Copy,
  Check,
  ChevronDown,
  FileText,
} from 'lucide-react'
import { Button } from '#/components/ui/button'
import { ToggleGroup, ToggleGroupItem } from '#/components/ui/toggle-group'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '#/components/ui/tooltip'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '#/components/ui/dropdown-menu'
import { Separator } from '#/components/ui/separator'
import type { ViewMode } from '#/hooks/useFileStore'
import type { Stats } from '#/hooks/useStats'
import { useEffect, useState } from 'react'

type ThemeMode = 'light' | 'dark' | 'auto'

interface ToolbarProps {
  fileName: string
  viewMode: ViewMode
  sidebarOpen: boolean
  stats: Stats
  onViewModeChange: (mode: ViewMode) => void
  onToggleSidebar: () => void
  onExportMd: () => void
  onExportHtml: () => void
  onExportPdf: () => void
  onCopy: () => void
}

export default function Toolbar({
  fileName,
  viewMode,
  sidebarOpen,
  stats,
  onViewModeChange,
  onToggleSidebar,
  onExportMd,
  onExportHtml,
  onExportPdf,
  onCopy,
}: ToolbarProps) {
  const [themeMode, setThemeMode] = useState<ThemeMode>('auto')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark' || stored === 'auto') {
      setThemeMode(stored)
    }
  }, [])

  function cycleTheme() {
    const next: ThemeMode =
      themeMode === 'light' ? 'dark' : themeMode === 'dark' ? 'auto' : 'light'
    setThemeMode(next)
    localStorage.setItem('theme', next)

    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)',
    ).matches
    const resolved =
      next === 'auto' ? (prefersDark ? 'dark' : 'light') : next
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.classList.add(resolved)
    document.documentElement.style.colorScheme = resolved
    if (next === 'auto') {
      document.documentElement.removeAttribute('data-theme')
    } else {
      document.documentElement.setAttribute('data-theme', next)
    }
  }

  function handleCopy() {
    onCopy()
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const ThemeIcon =
    themeMode === 'dark' ? Moon : themeMode === 'light' ? Sun : Monitor

  return (
    <TooltipProvider delayDuration={300}>
      <div className="editor-toolbar flex h-16 items-center gap-4 border-b border-border bg-card px-5">
        {/* Left: Sidebar toggle + file name + stats */}
        <div className="flex items-center gap-3 min-w-0">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 text-muted-foreground hover:text-foreground"
                onClick={onToggleSidebar}
              >
                <PanelLeft className="h-5 w-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}</p>
            </TooltipContent>
          </Tooltip>

          <span className="truncate text-base font-bold text-foreground max-w-[180px] sm:max-w-none">
            {fileName}
          </span>

          <Separator orientation="vertical" className="mx-1 h-6 hidden md:block" />

          {/* Stats */}
          <div className="hidden md:flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {stats.readTime} Min Read
            </span>
            <span className="flex items-center gap-1.5">
              <AlignLeft className="h-4 w-4" />
              {stats.wordCount.toLocaleString()} Words
            </span>
            <span className="flex items-center gap-1.5">
              <Type className="h-4 w-4" />
              {stats.charCount.toLocaleString()} Chars
            </span>
          </div>
        </div>

        {/* Center: View mode toggle */}
        <div className="flex-1 flex justify-center">
          <ToggleGroup
            type="single"
            value={viewMode}
            onValueChange={(val: string) => {
              if (val) onViewModeChange(val as ViewMode)
            }}
            className="bg-muted/60 rounded-lg p-1 gap-1"
          >
            <ToggleGroupItem
              value="editor"
              aria-label="Editor mode"
              className="h-9 gap-2 rounded-md px-4 text-sm font-medium data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:shadow-sm"
            >
              <Code2 className="h-4 w-4" />
              <span>Editor</span>
            </ToggleGroupItem>
            <ToggleGroupItem
              value="split"
              aria-label="Split mode"
              className="h-9 gap-2 rounded-md px-4 text-sm font-medium data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:shadow-sm"
            >
              <Columns2 className="h-4 w-4" />
              <span>Split</span>
            </ToggleGroupItem>
            <ToggleGroupItem
              value="preview"
              aria-label="Preview mode"
              className="h-9 gap-2 rounded-md px-4 text-sm font-medium data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:shadow-sm"
            >
              <Eye className="h-4 w-4" />
              <span>Preview</span>
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        {/* Right: Export + Copy + Theme */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {/* Export dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="default"
                className="h-9 gap-2 px-4 text-sm text-muted-foreground hover:text-foreground"
              >
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">Export</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuItem onClick={onExportMd} className="gap-2.5 py-2">
                <FileText className="h-4 w-4" />
                Markdown (.md)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onExportHtml} className="gap-2.5 py-2">
                <FileText className="h-4 w-4" />
                HTML (.html)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onExportPdf} className="gap-2.5 py-2">
                <FileText className="h-4 w-4" />
                PDF (.pdf)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Copy button */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="default"
                className="h-9 gap-2 px-4 text-sm text-muted-foreground hover:text-foreground"
                onClick={handleCopy}
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                <span className="hidden sm:inline">
                  {copied ? 'Copied!' : 'Copy'}
                </span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{copied ? 'Copied to clipboard!' : 'Copy markdown'}</p>
            </TooltipContent>
          </Tooltip>

          <Separator orientation="vertical" className="mx-1.5 h-6" />

          {/* Theme toggle */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 text-muted-foreground hover:text-foreground"
                onClick={cycleTheme}
              >
                <ThemeIcon className="h-5 w-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>
                Theme:{' '}
                {themeMode === 'auto'
                  ? 'System'
                  : themeMode === 'dark'
                    ? 'Dark'
                    : 'Light'}
              </p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </TooltipProvider>
  )
}
