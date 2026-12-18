import { useRef, useState, type PointerEvent, type KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowLeftRight, Sparkles } from 'lucide-react';

export interface BeforeAfterCase {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  sourceNote: string;
}

interface BeforeAfterSliderProps {
  cases: BeforeAfterCase[];
}

export function BeforeAfterSlider({ cases }: BeforeAfterSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = cases[activeIndex] || cases[0];

  const updatePositionFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, raw));
    setPosition(clamped);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUpOrCancel = (e: PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 5));
    }
  };

  const selectCase = (idx: number) => {
    setActiveIndex(idx);
    setPosition(50);
  };

  return (
    <section id="przed-po" className="py-14 sm:py-20 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B52]">
              <Sparkles className="w-4 h-4" />
              Porównanie efektu pracy
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2 tracking-tight">
              Zobacz różnicę przed i po realizacji
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#D1D5DB]">
              Przesuń suwak: <strong className="text-[#D99B52]">w lewo</strong> — efekt <strong className="text-white">PO</strong>, <strong className="text-[#D99B52]">w prawo</strong> — stan <strong className="text-white">PRZED</strong>.
            </p>
          </div>

          {cases.length > 1 && (
            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#121418] border border-white/10 self-start lg:self-auto">
              {cases.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectCase(idx)}
                    className={`relative px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      active ? 'text-[#0A0B0D]' : 'text-[#9CA3AF] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="beforeAfterCaseTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#D99B52]"
                      />
                    )}
                    <span className="relative z-10">{item.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="bg-[#121418] rounded-2xl border border-white/10 p-3 sm:p-5 shadow-2xl">
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label="Suwak porównania przed i po"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUpOrCancel}
            onPointerCancel={handlePointerUpOrCancel}
            onKeyDown={handleKeyDown}
            style={{ touchAction: 'pan-y' }}
            className="relative w-full aspect-[4/3] sm:aspect-[16/10] max-h-[560px] rounded-xl overflow-hidden select-none cursor-ew-resize bg-[#0A0B0D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B52]"
          >
            {/* Base layer (RIGHT side): PO (clean result) */}
            <img
              src={current.afterImage}
              alt={current.afterAlt}
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
            />

            {/* Clipped top layer (LEFT side): PRZED (before state) */}
            <img
              src={current.beforeImage}
              alt={current.beforeAlt}
              draggable={false}
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
            />

            {/* Corner Labels */}
            <span className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 px-3 py-1 rounded-full bg-[#0A0B0D]/80 backdrop-blur-sm border border-white/20 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white pointer-events-none">
              PRZED
            </span>
            <span className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 px-3 py-1 rounded-full bg-[#D99B52] text-[#0A0B0D] text-[11px] sm:text-xs font-extrabold uppercase tracking-wider shadow pointer-events-none">
              PO
            </span>

            {/* Vertical Divider & Amber/Gold Handle */}
            <div
              style={{ left: `${position}%` }}
              className="absolute inset-y-0 z-20 -translate-x-1/2 flex items-center justify-center pointer-events-none"
            >
              <div className="w-[2px] h-full bg-white/90 shadow-[0_0_10px_rgba(0,0,0,0.65)]" />
              <div className="absolute w-11 h-11 rounded-full bg-[#D99B52] text-[#0A0B0D] border-2 border-white shadow-xl flex items-center justify-center">
                <ArrowLeftRight className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="mt-4 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                {current.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#9CA3AF]">{current.subtitle}</p>
            </div>
            <span className="text-[11px] text-[#9CA3AF] bg-[#0A0B0D] border border-white/10 rounded-lg px-3 py-1.5 self-start sm:self-auto">
              {current.sourceNote}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
