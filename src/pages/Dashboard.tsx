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
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-14 border-b border-border flex items-center justify-between px-3 md:px-5 shrink-0">
        <div className="flex items-center gap-2 md:gap-3">
          <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Presentation className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary" />
          </div>
          <span className="font-display font-bold text-foreground text-base md:text-lg">Elexico</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search slides..."
              className="glass-input pl-9 pr-4 py-1.5 text-xs w-32 md:w-48"
            />
            {searchQuery && (
              <button
                onClick={() => handleSearch("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                title="Clear search"
              >
                ×
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        {/* Mobile Slide Dots - visible only on mobile */}
        <div className="md:hidden fixed bottom-20 left-1/2 -translate-x-1/2 z-10 flex gap-1.5 bg-background/80 backdrop-blur-sm px-3 py-2 rounded-full border border-border">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                currentSlide === idx 
                  ? 'bg-primary w-6' 
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
              title={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
        
        {/* Sidebar */}
        <aside className="hidden md:block w-40 lg:w-52 border-r border-border p-2 lg:p-3 overflow-y-auto shrink-0 space-y-2">
          {filteredSlides.length === 0 ? (
            <div className="text-center text-muted-foreground text-xs p-4">
              No slides found
            </div>
          ) : (
            filteredSlides.map((slide) => {
              const idx = slides.findIndex(s => s.id === slide.id);
              return (
                <button
                  key={slide.id}
                  onClick={() => goTo(idx)}
                  className={`w-full slide-thumbnail ${
                    currentSlide === idx ? "slide-thumbnail-active" : ""
                  }`}
                >
                  <div className={`aspect-video bg-gradient-to-br ${slide.gradient} p-2 lg:p-3 flex flex-col justify-between`}>
                    <span className="text-[8px] lg:text-[10px] text-muted-foreground font-medium">
                      {slide.person}
                    </span>
                    <div>
                      <p className="text-[10px] lg:text-xs font-semibold text-foreground leading-tight">
                        {slide.title}
                      </p>
                      <p className="text-[8px] lg:text-[9px] text-muted-foreground">{slide.subtitle}</p>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </aside>

        {/* Main Canvas */}
        <main className="flex-1 flex flex-col min-h-0">
          <div className="flex-1 flex items-center justify-center p-2 md:p-4 lg:p-6 overflow-hidden">
            <div
              className="w-full max-w-5xl aspect-video bg-card rounded-lg md:rounded-2xl border border-border shadow-2xl overflow-hidden relative"
              style={{ transform: `scale(${zoom})`, transition: "transform 0.3s ease" }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${slides[currentSlide].gradient}`} />
              <div className="relative h-full" key={currentSlide}>
                <SlideRenderer slideId={slides[currentSlide].id} onViewMore={openDetails} />
              </div>
            </div>
          </div>

          {/* Control Bar */}
          <div className="border-t border-border px-2 md:px-5 py-2 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-0.5 md:gap-1">
              <button onClick={() => setZoom(z => Math.min(z + 0.1, 1.5))} className="control-btn hidden sm:flex" title="Zoom In">
                <ZoomIn className="w-4 h-4" />
              </button>
              <button onClick={() => setZoom(z => Math.max(z - 0.1, 0.5))} className="control-btn hidden sm:flex" title="Zoom Out">
                <ZoomOut className="w-4 h-4" />
              </button>
              <button onClick={() => setZoom(1)} className="control-btn hidden sm:flex" title="Reset Zoom">
                <RotateCcw className="w-4 h-4" />
              </button>
              <div className="w-px h-5 bg-border mx-1 hidden sm:block" />
              <button onClick={() => goTo(currentSlide - 1)} className="control-btn" title="Previous Slide">
                <ArrowUp className="w-3.5 h-3.5 md:w-4 md:h-4" />
              </button>
              <button onClick={() => goTo(currentSlide + 1)} className="control-btn" title="Next Slide">
                <ArrowDown className="w-3.5 h-3.5 md:w-4 md:h-4" />
              </button>
              <div className="w-px h-5 bg-border mx-1 hidden md:block" />
              <button onClick={() => window.print()} className="control-btn hidden md:flex" title="Export PDF">
                <Download className="w-4 h-4" />
              </button>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-1 md:gap-3">
              <button
                onClick={() => goTo(currentSlide - 1)}
                disabled={currentSlide === 0}
                className="nav-btn disabled:opacity-30 disabled:cursor-not-allowed text-xs md:text-sm px-2 py-1.5 md:px-4 md:py-2"
              >
                <ChevronLeft className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span className="hidden sm:inline">Prev</span>
              </button>
              <span className="text-[10px] md:text-sm text-muted-foreground font-medium min-w-[60px] md:min-w-[90px] text-center">
                {currentSlide + 1}/{slides.length}
              </span>
              <button
                onClick={() => goTo(currentSlide + 1)}
                disabled={currentSlide === slides.length - 1}
                className="nav-btn disabled:opacity-30 disabled:cursor-not-allowed text-xs md:text-sm px-2 py-1.5 md:px-4 md:py-2"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-3.5 h-3.5 md:w-4 md:h-4" />
              </button>
            </div>

            <div className="w-0 md:w-32" />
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
