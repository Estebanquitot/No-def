import { useState, useEffect, useCallback } from 'react';
import {
  ChevronLeft, ChevronRight, Maximize, Minimize, Menu as MenuIcon,
  X, Home, Square, GitBranch, ListTree, Workflow, CheckCircle, Grid3x3,
} from 'lucide-react';
import { SLIDES_META, SECTIONS } from '@/lib/slides-data';

import SlideCover from '@/slides/SlideCover';
import SlideIntro from '@/slides/SlideIntro';
import SlideBreakIntro from '@/slides/SlideBreakIntro';
import SlideBreakEx1 from '@/slides/SlideBreakEx1';
import SlideBreakEx2 from '@/slides/SlideBreakEx2';
import SlideSwitchIntro from '@/slides/SlideSwitchIntro';
import SlideSwitchEx1 from '@/slides/SlideSwitchEx1';
import SlideSwitchEx2 from '@/slides/SlideSwitchEx2';
import SlideCaseIntro from '@/slides/SlideCaseIntro';
import SlideCaseEx1 from '@/slides/SlideCaseEx1';
import SlideCaseEx2 from '@/slides/SlideCaseEx2';
import SlideTogether from '@/slides/SlideTogether';
import SlideIntegrador from '@/slides/SlideIntegrador';
import SlideComparacion from '@/slides/SlideComparacion';
import SlideConclusion from '@/slides/SlideConclusion';

const SLIDES = [
  SlideCover, SlideIntro, SlideBreakIntro, SlideBreakEx1, SlideBreakEx2,
  SlideSwitchIntro, SlideSwitchEx1, SlideSwitchEx2,
  SlideCaseIntro, SlideCaseEx1, SlideCaseEx2,
  SlideTogether, SlideIntegrador, SlideComparacion, SlideConclusion,
];

const ICON_MAP: Record<string, typeof Home> = {
  Home, Square, GitBranch, ListTree, Workflow, CheckCircle,
};

export default function App() {
  const [current, setCurrent] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(false);

  const total = SLIDES.length;
  const meta = SLIDES_META[current];

  const goNext = useCallback(() => {
    setCurrent((c) => Math.min(c + 1, total - 1));
  }, [total]);

  const goPrev = useCallback(() => {
    setCurrent((c) => Math.max(c - 1, 0));
  }, []);

  const goTo = useCallback((i: number) => {
    setCurrent(i);
    setMenuOpen(false);
    setOverviewOpen(false);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Some environments don't support fullscreen
    }
  }, []);

  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          e.preventDefault();
          goNext();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          goPrev();
          break;
        case 'f':
        case 'F':
          if (!e.ctrlKey && !e.metaKey) toggleFullscreen();
          break;
        case 'Escape':
          if (menuOpen) setMenuOpen(false);
          else if (overviewOpen) setOverviewOpen(false);
          else if (document.fullscreenElement) toggleFullscreen();
          break;
        case 'Home':
          e.preventDefault();
          goTo(0);
          break;
        case 'End':
          e.preventDefault();
          goTo(total - 1);
          break;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev, goTo, toggleFullscreen, menuOpen, overviewOpen, total]);

  const CurrentSlide = SLIDES[current];
  const progress = ((current + 1) / total) * 100;

  // Group slides by section for menu
  const sectionGroups = SECTIONS.map((sec) => ({
    ...sec,
    slides: SLIDES_META.map((m, i) => ({ ...m, index: i })).filter((m) => m.section === sec.name),
  }));

  return (
    <div className="fixed inset-0 bg-[#05070d] overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" />
      <div className="absolute inset-0 bg-grid-fine opacity-30 pointer-events-none" />

      {/* Scanline effect (subtle) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
        <div className="w-full h-32 bg-gradient-to-b from-transparent via-[#00e5ff] to-transparent" style={{ animation: 'scanline 8s linear infinite' }} />
      </div>

      {/* Slide content */}
      <div key={current} className="absolute inset-0 slide-enter overflow-y-auto">
        <CurrentSlide />
      </div>

      {/* ===== Top bar ===== */}
      <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-4 md:px-6 py-3 pointer-events-none">
        {/* Left: section indicator */}
        <div className="flex items-center gap-3 pointer-events-auto">
          <div className="glass-bright rounded-full px-3 py-1.5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ background: meta.sectionColor }} />
            <span className="font-mono text-xs text-[#8b96b8]">{meta.section}</span>
          </div>
          <span className="font-mono text-xs text-[#5a6488] hidden md:inline">
            {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        {/* Right: controls */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={() => setOverviewOpen(true)}
            className="glass-bright rounded-lg p-2 text-[#8b96b8] hover:text-[#00e5ff] transition-colors"
            title="Vista de diapositivas"
          >
            <Grid3x3 size={18} />
          </button>
          <button
            onClick={() => setMenuOpen(true)}
            className="glass-bright rounded-lg p-2 text-[#8b96b8] hover:text-[#00e5ff] transition-colors"
            title="Menú"
          >
            <MenuIcon size={18} />
          </button>
          <button
            onClick={toggleFullscreen}
            className="glass-bright rounded-lg p-2 text-[#8b96b8] hover:text-[#00e5ff] transition-colors"
            title="Presentar (F)"
          >
            {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
          </button>
        </div>
      </div>

      {/* ===== Progress bar ===== */}
      <div className="absolute top-0 left-0 right-0 z-40 h-0.5 bg-[#1e2740]">
        <div
          className="h-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${meta.sectionColor}, ${meta.sectionColor}80)` }}
        />
      </div>

      {/* ===== Bottom bar ===== */}
      <div className="absolute bottom-0 left-0 right-0 z-30 flex items-center justify-between px-4 md:px-6 py-3 pointer-events-none">
        {/* Left: slide title */}
        <div className="pointer-events-auto hidden md:block">
          <span className="font-mono text-xs text-[#5a6488]">{meta.title}</span>
        </div>

        {/* Center: nav buttons */}
        <div className="flex items-center gap-2 mx-auto pointer-events-auto">
          <button
            onClick={goPrev}
            disabled={current === 0}
            className="glass-bright rounded-lg p-2.5 text-[#8b96b8] hover:text-[#00e5ff] disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95"
            title="Anterior (←)"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="glass-bright rounded-lg px-3.5 py-2 font-mono text-xs text-[#8b96b8]">
            {current + 1} <span className="text-[#3a4565]">/</span> {total}
          </div>
          <button
            onClick={goNext}
            disabled={current === total - 1}
            className="glass-bright rounded-lg p-2.5 text-[#8b96b8] hover:text-[#00e5ff] disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95"
            title="Siguiente (→)"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Right: Presentar button */}
        <div className="pointer-events-auto hidden md:block">
          <button
            onClick={toggleFullscreen}
            className="glass-bright rounded-lg px-4 py-2 flex items-center gap-2 text-sm text-[#e6ecff] hover:text-[#00e5ff] transition-colors"
            style={{ borderColor: isFullscreen ? '#00e5ff40' : undefined }}
          >
            {isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
            <span className="font-mono text-xs">{isFullscreen ? 'Salir' : 'Presentar'}</span>
          </button>
        </div>
      </div>

      {/* ===== Menu drawer ===== */}
      {menuOpen && (
        <div className="absolute inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setMenuOpen(false)} />
          <div className="relative w-80 max-w-[85vw] h-full glass-bright border-r border-[#1e2740] overflow-y-auto animate-slide-in-left">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#1e2740]">
              <span className="font-mono text-sm font-bold text-[#e6ecff]">Navegación</span>
              <button onClick={() => setMenuOpen(false)} className="text-[#8b96b8] hover:text-[#00e5ff] transition-colors">
                <X size={18} />
              </button>
            </div>
            <div className="p-4 space-y-5">
              {sectionGroups.map((group) => {
                const Icon = ICON_MAP[group.icon] || Home;
                return (
                  <div key={group.name}>
                    <div className="flex items-center gap-2 mb-2 px-2">
                      <Icon size={14} style={{ color: group.color }} />
                      <span className="font-mono text-xs uppercase tracking-wider" style={{ color: group.color }}>{group.name}</span>
                    </div>
                    <div className="space-y-0.5">
                      {group.slides.map((s) => (
                        <button
                          key={s.index}
                          onClick={() => goTo(s.index)}
                          className={`w-full text-left px-3 py-2 rounded-lg font-mono text-sm transition-colors ${s.index === current ? 'bg-[#00e5ff]/10 text-[#00e5ff]' : 'text-[#8b96b8] hover:bg-[#1e2740]/50 hover:text-[#e6ecff]'}`}
                        >
                          <span className="text-[#5a6488] mr-2">{String(s.index + 1).padStart(2, '0')}</span>
                          {s.title}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ===== Overview grid ===== */}
      {overviewOpen && (
        <div className="absolute inset-0 z-50 flex flex-col">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md animate-fade-in" onClick={() => setOverviewOpen(false)} />
          <div className="relative z-10 w-full h-full overflow-y-auto p-6 md:p-10 animate-fade-in-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-[#e6ecff]">Diapositivas</h2>
              <button onClick={() => setOverviewOpen(false)} className="glass-bright rounded-lg p-2 text-[#8b96b8] hover:text-[#00e5ff] transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {SLIDES_META.map((m, i) => {
                const SlideComp = SLIDES[i];
                return (
                  <button
                    key={m.id}
                    onClick={() => goTo(i)}
                    className={`group glass-bright rounded-xl p-4 text-left transition-all hover:scale-[1.03] ${i === current ? 'border-[#00e5ff]/60 glow-cyan' : ''}`}
                    style={{ borderColor: i === current ? '#00e5ff60' : '#1e2740' }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 rounded-full" style={{ background: m.sectionColor }} />
                      <span className="font-mono text-xs text-[#5a6488]">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <div className="font-mono text-sm text-[#e6ecff] group-hover:text-[#00e5ff] transition-colors line-clamp-2">{m.title}</div>
                    <div className="font-mono text-xs text-[#5a6488] mt-1">{m.section}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ===== Keyboard hint (first slide only) ===== */}
      {current === 0 && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 animate-fade-in pointer-events-none" style={{ animationDelay: '1.2s' }}>
          <div className="glass rounded-full px-4 py-2 flex items-center gap-3 text-xs font-mono text-[#5a6488]">
            <span>← → navegar</span>
            <span className="text-[#3a4565]">·</span>
            <span>F presentar</span>
            <span className="text-[#3a4565]">·</span>
            <span>Esc salir</span>
          </div>
        </div>
      )}
    </div>
  );
}
