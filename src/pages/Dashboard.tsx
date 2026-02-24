import { useState, useCallback } from "react";
import {
  Presentation, ChevronLeft, ChevronRight, ZoomIn, ZoomOut,
  RotateCcw, ArrowUp, ArrowDown, Download, Search,
} from "lucide-react";
import { slides } from "@/data/slides";
import SlideRenderer from "@/components/SlideRenderer";
import SlideDetailsModal from "@/components/SlideDetailsModal";

const Dashboard = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSlide, setModalSlide] = useState(1);

  const goTo = useCallback((idx: number) => {
    if (idx >= 0 && idx < slides.length) setCurrentSlide(idx);
  }, []);

  const openDetails = useCallback(() => {
    setModalSlide(slides[currentSlide].id);
    setModalOpen(true);
  }, [currentSlide]);

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-14 border-b border-border flex items-center justify-between px-5 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Presentation className="w-4 h-4 text-primary" />
          </div>
          <span className="font-display font-bold text-foreground text-lg">Elexico</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              placeholder="Search slides..."
              className="glass-input pl-9 pr-4 py-1.5 text-xs w-48"
            />
          </div>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <aside className="w-52 border-r border-border p-3 overflow-y-auto shrink-0 space-y-2">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => goTo(idx)}
              className={`w-full slide-thumbnail ${
                currentSlide === idx ? "slide-thumbnail-active" : ""
              }`}
            >
              <div className={`aspect-video bg-gradient-to-br ${slide.gradient} p-3 flex flex-col justify-between`}>
                <span className="text-[10px] text-muted-foreground font-medium">
                  {slide.person}
                </span>
                <div>
                  <p className="text-xs font-semibold text-foreground leading-tight">
                    {slide.title}
                  </p>
                  <p className="text-[9px] text-muted-foreground">{slide.subtitle}</p>
                </div>
              </div>
            </button>
          ))}
        </aside>

        {/* Main Canvas */}
        <main className="flex-1 flex flex-col min-h-0">
          <div className="flex-1 flex items-center justify-center p-6 overflow-hidden">
            <div
              className="w-full max-w-5xl aspect-video bg-card rounded-2xl border border-border shadow-2xl overflow-hidden relative"
              style={{ transform: `scale(${zoom})`, transition: "transform 0.3s ease" }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${slides[currentSlide].gradient}`} />
              <div className="relative h-full" key={currentSlide}>
                <SlideRenderer slideId={slides[currentSlide].id} onViewMore={openDetails} />
              </div>
            </div>
          </div>

          {/* Control Bar */}
          <div className="border-t border-border px-5 py-2 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1">
              <button onClick={() => setZoom(z => Math.min(z + 0.1, 1.5))} className="control-btn" title="Zoom In">
                <ZoomIn className="w-4 h-4" />
              </button>
              <button onClick={() => setZoom(z => Math.max(z - 0.1, 0.5))} className="control-btn" title="Zoom Out">
                <ZoomOut className="w-4 h-4" />
              </button>
              <button onClick={() => setZoom(1)} className="control-btn" title="Reset Zoom">
                <RotateCcw className="w-4 h-4" />
              </button>
              <div className="w-px h-5 bg-border mx-1" />
              <button onClick={() => goTo(currentSlide - 1)} className="control-btn" title="Previous Slide">
                <ArrowUp className="w-4 h-4" />
              </button>
              <button onClick={() => goTo(currentSlide + 1)} className="control-btn" title="Next Slide">
                <ArrowDown className="w-4 h-4" />
              </button>
              <div className="w-px h-5 bg-border mx-1" />
              <button onClick={() => window.print()} className="control-btn" title="Export PDF">
                <Download className="w-4 h-4" />
              </button>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => goTo(currentSlide - 1)}
                disabled={currentSlide === 0}
                className="nav-btn disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                Prev
              </button>
              <span className="text-sm text-muted-foreground font-medium min-w-[90px] text-center">
                Page {currentSlide + 1} of {slides.length}
              </span>
              <button
                onClick={() => goTo(currentSlide + 1)}
                disabled={currentSlide === slides.length - 1}
                className="nav-btn disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="w-32" />
          </div>

          {/* Progress Bar */}
          <div className="h-1 w-full bg-muted shrink-0">
            <div
              className="h-full bg-primary rounded-r-full transition-all duration-500 ease-out"
              style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
            />
          </div>
        </main>
      </div>

      <SlideDetailsModal
        slideId={modalSlide}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
};

export default Dashboard;
