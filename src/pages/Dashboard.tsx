import { useState, useCallback, useEffect } from "react";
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
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredSlides, setFilteredSlides] = useState(slides);

  const goTo = useCallback((idx: number) => {
    if (idx >= 0 && idx < slides.length) setCurrentSlide(idx);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalOpen) return; // Don't navigate when modal is open
      
      switch(e.key) {
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault();
          goTo(currentSlide - 1);
          break;
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ': // Spacebar
          e.preventDefault();
          goTo(currentSlide + 1);
          break;
        case 'Home':
          e.preventDefault();
          goTo(0);
          break;
        case 'End':
          e.preventDefault();
          goTo(slides.length - 1);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide, modalOpen, goTo]);

  const openDetails = useCallback(() => {
    setModalSlide(slides[currentSlide].id);
    setModalOpen(true);
  }, [currentSlide]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setFilteredSlides(slides);
      return;
    }
    
    const lowercaseQuery = query.toLowerCase();
    const filtered = slides.filter(slide => 
      slide.title.toLowerCase().includes(lowercaseQuery) ||
      slide.subtitle.toLowerCase().includes(lowercaseQuery) ||
      slide.person.toLowerCase().includes(lowercaseQuery)
    );
    setFilteredSlides(filtered);
    
    // Jump to first matching slide if any
    if (filtered.length > 0) {
      const firstMatchIndex = slides.findIndex(s => s.id === filtered[0].id);
      if (firstMatchIndex !== -1) {
        setCurrentSlide(firstMatchIndex);
      }
    }
  }, []);

  return (
    <div className="dashboard-root bg-background flex flex-col">

      {/* ════ HEADER ════════════════════════════════════════════ */}
      <header className="dashboard-header border-b border-border flex items-center justify-between px-4 md:px-6 shrink-0 gap-3">
        {/* Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center">
            <Presentation className="w-4 h-4 text-primary" />
          </div>
          <span className="font-display font-bold text-foreground text-base md:text-xl tracking-tight">Elexico</span>
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-[200px] sm:max-w-sm md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
          <input
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search slides…"
            className="glass-input pl-9 pr-7 py-1.5 text-xs sm:text-sm w-full"
          />
          {searchQuery && (
            <button
              onClick={() => handleSearch("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-base leading-none"
              aria-label="Clear search"
            >×</button>
          )}
        </div>

        {/* Desktop: slide counter badge */}
        <div className="hidden md:flex items-center gap-1.5 shrink-0">
          <span className="text-xs text-muted-foreground tabular-nums">
            Slide <span className="text-foreground font-semibold">{currentSlide + 1}</span> of {slides.length}
          </span>
        </div>
      </header>

      {/* ════ BODY ══════════════════════════════════════════════ */}
      <div className="dashboard-body flex min-h-0">

        {/* ── SIDEBAR (desktop only) ──────────────────────────── */}
        <aside className="hidden md:flex flex-col w-44 lg:w-56 border-r border-border shrink-0 overflow-y-auto p-2.5 gap-2">
          {filteredSlides.length === 0 ? (
            <p className="text-center text-muted-foreground text-xs py-6 px-2">No slides match your search</p>
          ) : (
            filteredSlides.map((slide) => {
              const idx = slides.findIndex(s => s.id === slide.id);
              const isActive = currentSlide === idx;
              return (
                <button
                  key={slide.id}
                  onClick={() => goTo(idx)}
                  className={`w-full slide-thumbnail group ${isActive ? "slide-thumbnail-active" : ""}`}
                >
                  <div className={`aspect-video bg-gradient-to-br ${slide.gradient} p-2 flex flex-col items-center justify-center text-center gap-1`}>
                    <p className="text-xs lg:text-sm font-semibold text-foreground leading-snug">{slide.title}</p>
                    <p className="text-[10px] lg:text-xs text-muted-foreground leading-tight">{slide.subtitle}</p>
                  </div>
                  {/* slide number badge */}
                  <div className={`absolute top-1 right-1 w-4 h-4 rounded-full text-[8px] font-bold flex items-center justify-center transition-all
                    ${isActive ? 'bg-primary text-primary-foreground' : 'bg-background/60 text-muted-foreground opacity-0 group-hover:opacity-100'}`}>
                    {idx + 1}
                  </div>
                </button>
              );
            })
          )}
        </aside>

        {/* ── MAIN AREA ───────────────────────────────────────── */}
        <main className="flex-1 flex flex-col min-h-0 overflow-hidden">

          {/* Slide canvas */}
          <div className="flex-1 min-h-0 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-hidden">
            <div
              className="slide-canvas"
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: 'center center',
                transition: 'transform 0.3s cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${slides[currentSlide].gradient}`} />
              <div className="relative h-full" key={currentSlide}>
                <SlideRenderer slideId={slides[currentSlide].id} onViewMore={openDetails} />
              </div>
            </div>
          </div>

          {/* Mobile: dot indicators */}
          <div className="md:hidden flex justify-center items-center gap-1.5 py-2 shrink-0 px-4">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentSlide === idx
                    ? 'bg-primary w-6'
                    : 'w-1.5 bg-muted-foreground/25 hover:bg-muted-foreground/50'
                }`}
              />
            ))}
          </div>

          {/* ── CONTROL BAR ─────────────────────────────────────── */}
          <div className="border-t border-border px-3 md:px-5 py-2 flex items-center justify-between shrink-0">

            {/* Left cluster: zoom + step arrows + export */}
            <div className="flex items-center gap-0.5">
              <button onClick={() => setZoom(z => Math.min(z + 0.1, 2))} className="control-btn hidden sm:flex" title="Zoom In">
                <ZoomIn className="w-4 h-4" />
              </button>
              <button onClick={() => setZoom(z => Math.max(z - 0.1, 0.3))} className="control-btn hidden sm:flex" title="Zoom Out">
                <ZoomOut className="w-4 h-4" />
              </button>
              <button onClick={() => setZoom(1)} className="control-btn hidden sm:flex" title="Reset Zoom">
                <RotateCcw className="w-4 h-4" />
              </button>
              <div className="w-px h-4 bg-border mx-1 hidden sm:block" />
              <button onClick={() => goTo(currentSlide - 1)} disabled={currentSlide === 0} className="control-btn disabled:opacity-30" title="Step back">
                <ArrowUp className="w-4 h-4" />
              </button>
              <button onClick={() => goTo(currentSlide + 1)} disabled={currentSlide === slides.length - 1} className="control-btn disabled:opacity-30" title="Step forward">
                <ArrowDown className="w-4 h-4" />
              </button>
              <div className="w-px h-4 bg-border mx-1 hidden md:block" />
              <button onClick={() => window.print()} className="control-btn hidden md:flex" title="Export / Print">
                <Download className="w-4 h-4" />
              </button>
            </div>

            {/* Centre: Prev / counter / Next */}
            <div className="flex items-center gap-2 md:gap-3">
              <button
                onClick={() => goTo(currentSlide - 1)}
                disabled={currentSlide === 0}
                className="nav-btn disabled:opacity-30 disabled:cursor-not-allowed px-2.5 py-1.5 md:px-4 md:py-2 text-xs md:text-sm"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Prev</span>
              </button>

              <span className="text-xs md:text-sm text-muted-foreground font-medium tabular-nums whitespace-nowrap select-none">
                {currentSlide + 1} <span className="text-border">/</span> {slides.length}
              </span>

              <button
                onClick={() => goTo(currentSlide + 1)}
                disabled={currentSlide === slides.length - 1}
                className="nav-btn disabled:opacity-30 disabled:cursor-not-allowed px-2.5 py-1.5 md:px-4 md:py-2 text-xs md:text-sm"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right: zoom level pill (desktop) */}
            <div className="hidden md:flex items-center">
              <span className="text-[11px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-0.5 w-full bg-muted shrink-0">
            <div
              className="h-full bg-primary transition-all duration-500 ease-out"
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
