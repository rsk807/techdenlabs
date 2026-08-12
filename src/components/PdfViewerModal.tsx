"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, ZoomIn, ZoomOut, RotateCcw, Maximize2, Minimize2, FileText, ExternalLink } from "lucide-react";
import { trackEvent } from "@/utils/analytics";
import { lockBodyScroll } from "@/utils/scroll";

interface PdfViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl: string;
  downloadUrl: string;
  title: string;
  domainSlug: string;
}

export default function PdfViewerModal({
  isOpen,
  onClose,
  pdfUrl,
  downloadUrl,
  title,
  domainSlug,
}: PdfViewerModalProps) {
  const [zoom, setZoom] = useState(100);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    lockBodyScroll(isOpen);
    if (isOpen) {
      trackEvent("preview_brochure", domainSlug, title);
    }
    return () => {
      if (isOpen) {
        lockBodyScroll(false);
      }
      setZoom(100);
      setIsFullscreen(false);
    };
  }, [isOpen, domainSlug, title]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 25, 200));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 25, 50));
  const handleResetZoom = () => setZoom(100);

  const handleDownload = () => {
    trackEvent("download_brochure", domainSlug, title);
  };

  const toggleFullscreen = () => {
    setIsFullscreen((prev) => !prev);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={`bg-[#0b0f19] border border-white/10 rounded-2xl relative overflow-hidden shadow-2xl flex flex-col z-10 text-white transition-all duration-300 ${
              isFullscreen
                ? "w-full h-full rounded-none fixed inset-0"
                : "w-[95vw] h-[85vh] sm:w-full sm:max-w-5xl sm:h-[90vh]"
            }`}
          >
            {/* Header / Toolbar */}
            <div className="px-3 sm:px-6 py-3 border-b border-white/5 bg-slate-950/80 flex items-center justify-between gap-2.5 shrink-0">
              {/* Title & Document Badge */}
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-primary-blue/20 flex items-center justify-center border border-primary-blue/30 shrink-0">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-accent-sky" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-xs sm:text-base font-bold text-white truncate">
                    {title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-slate-400">
                    <span className="text-accent-sky font-semibold truncate">Curriculum Brochure</span>
                    <span>•</span>
                    <span>PDF</span>
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-1.5 shrink-0">
                {/* Zoom Controls (Hidden on small mobile) */}
                <div className="hidden sm:flex items-center gap-1 bg-slate-900/80 border border-white/5 rounded-lg p-1">
                  <button
                    onClick={handleZoomOut}
                    className="p-1.5 rounded hover:bg-slate-800 text-slate-300 hover:text-white transition-colors min-h-[36px]"
                    title="Zoom Out"
                    aria-label="Zoom Out"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono px-1.5 text-slate-300 min-w-[3rem] text-center">
                    {zoom}%
                  </span>
                  <button
                    onClick={handleZoomIn}
                    className="p-1.5 rounded hover:bg-slate-800 text-slate-300 hover:text-white transition-colors min-h-[36px]"
                    title="Zoom In"
                    aria-label="Zoom In"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleResetZoom}
                    className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors min-h-[36px]"
                    title="Reset Zoom"
                    aria-label="Reset Zoom"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Open in New Window */}
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:inline-flex p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/5 transition-colors"
                  title="Open in new window"
                  aria-label="Open in new window"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>

                {/* Fullscreen Toggle */}
                <button
                  onClick={toggleFullscreen}
                  className="hidden md:inline-flex p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/5 transition-colors"
                  title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                  aria-label="Toggle Fullscreen"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>

                {/* Direct Download Button */}
                <a
                  href={downloadUrl}
                  download
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold liquid-glass-btn text-white transition-all cursor-pointer shadow-md shadow-primary-blue/25 min-h-[40px]"
                >
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Download</span>
                </a>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label="Close Modal"
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>
            </div>

            {/* Viewer Content Area */}
            <div data-lenis-prevent className="flex-1 bg-[#060913] relative overflow-auto flex items-center justify-center p-2 sm:p-4">
              <div
                style={{
                  width: `${zoom}%`,
                  height: "100%",
                  minHeight: "100%",
                  transition: "width 0.2s ease-out",
                }}
                className="flex items-center justify-center w-full h-full relative"
              >
                <object
                  data={pdfUrl}
                  type="application/pdf"
                  className="w-full h-full rounded-lg border border-white/5 shadow-2xl bg-white"
                >
                  <iframe
                    src={pdfUrl}
                    title={title}
                    className="w-full h-full rounded-lg border border-white/5 shadow-2xl bg-white"
                  >
                    <div className="p-8 text-center text-slate-300">
                      <p className="mb-4">Unable to display PDF directly in your browser.</p>
                      <a
                        href={downloadUrl}
                        download
                        className="px-4 py-2 rounded-lg liquid-glass-btn text-white inline-flex items-center gap-2"
                      >
                        <Download className="w-4 h-4" /> Download PDF Brochure
                      </a>
                    </div>
                  </iframe>
                </object>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
