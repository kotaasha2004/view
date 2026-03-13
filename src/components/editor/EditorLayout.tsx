import { useRef, useCallback, useMemo } from "react";
import { useFileStore } from "@/hooks/useFileStore";
import { useStats } from "@/hooks/useStats";
import Toolbar from "./Toolbar";
import Sidebar from "./Sidebar";
import StatsBar from "./StatsBar";
import MarkdownEditor from "./MarkdownEditor";
import MarkdownPreview from "./MarkdownPreview";
import SplitView from "./SplitView";
import { exportAsMarkdown, exportAsHtml, exportAsPdf } from "@/lib/export";
import { parseMarkdown } from "@/lib/markdown";

export default function EditorLayout() {
  const store = useFileStore();
  const stats = useStats(store.activeFile?.content ?? "");
  const previewRef = useRef<HTMLDivElement>(null);

  // Parse markdown to HTML using the full pipeline
  const parsedHtml = useMemo(
    () => parseMarkdown(store.activeFile?.content ?? ""),
    [store.activeFile?.content],
  );

  const handleContentChange = useCallback(
    (content: string) => {
      if (store.activeFile) {
        store.updateContent(store.activeFile.id, content);
      }
    },
    [store],
  );

  const handleCopy = useCallback(() => {
    if (store.activeFile) {
      navigator.clipboard.writeText(store.activeFile.content);
    }
  }, [store]);

  const handleExportMd = useCallback(() => {
    if (store.activeFile) {
      exportAsMarkdown(store.activeFile.name, store.activeFile.content);
    }
  }, [store]);

  const handleExportHtml = useCallback(() => {
    if (store.activeFile) {
      exportAsHtml(store.activeFile.name, parsedHtml);
    }
  }, [store, parsedHtml]);

  const handleExportPdf = useCallback(async () => {
    if (previewRef.current) {
      await exportAsPdf(
        store.activeFile?.name ?? "document",
        previewRef.current,
      );
    }
  }, [store]);

  return (
    <div className="editor-layout flex h-screen w-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <Sidebar
        files={store.files}
        activeFileId={store.activeFileId}
        isOpen={store.sidebarOpen}
        onClose={() => store.setSidebarOpen(false)}
        onSelectFile={store.setActiveFileId}
        onAddFile={store.addFile}
        onRenameFile={store.renameFile}
        onDeleteFile={store.deleteFile}
        onDeleteAll={store.deleteAllFiles}
        onImportFile={store.importFile}
      />

      {/* Main content area */}
      <div className="flex flex-1 flex-col min-w-0">
        <Toolbar
          fileName={store.activeFile?.name ?? "Untitled"}
          viewMode={store.viewMode}
          sidebarOpen={store.sidebarOpen}
          stats={stats}
          onViewModeChange={store.setViewMode}
          onToggleSidebar={() => store.setSidebarOpen(!store.sidebarOpen)}
          onExportMd={handleExportMd}
          onExportHtml={handleExportHtml}
          onExportPdf={handleExportPdf}
          onCopy={handleCopy}
        />

        {/* Editor / Preview / Split */}
        <div className="flex-1 overflow-hidden">
          {store.viewMode === "editor" && (
            <MarkdownEditor
              content={store.activeFile?.content ?? ""}
              onChange={handleContentChange}
            />
          )}
          {store.viewMode === "preview" && (
            <MarkdownPreview html={parsedHtml} previewRef={previewRef} />
          )}
          {store.viewMode === "split" && (
            <SplitView
              content={store.activeFile?.content ?? ""}
              html={parsedHtml}
              onChange={handleContentChange}
              previewRef={previewRef}
            />
          )}
        </div>

        {/* Compact stats bar — visible on mobile where toolbar stats are hidden */}
        <div className="sm:hidden">
          <StatsBar stats={stats} />
        </div>
      </div>
    </div>
  );
}
