import { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = 'ANTES',
  afterLabel = 'DEPOIS',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setPosition(pct);
  }, []);

  const onMouseDown = () => { isDragging.current = true; };
  const onMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) updatePosition(e.clientX);
  };
  const onMouseUp = () => { isDragging.current = false; };

  const onTouchStart = () => { isDragging.current = true; };
  const onTouchMove = (e: React.TouchEvent) => {
    if (isDragging.current) updatePosition(e.touches[0].clientX);
  };
  const onTouchEnd = () => { isDragging.current = false; };

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-2xl overflow-hidden select-none"
      style={{
        aspectRatio: '3/4',
        border: '0.5px solid rgba(201,168,76,0.4)',
        cursor: 'ew-resize',
        touchAction: 'none',
      }}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* AFTER (full width, always visible) */}
      <img
        src={afterSrc}
        alt="Depois"
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />

      {/* BEFORE (clipped to left side) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <img
          src={beforeSrc}
          alt="Antes"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ width: `${10000 / position}%`, maxWidth: 'none' }}
          draggable={false}
        />
      </div>

      {/* Linha divisória dourada */}
      <div
        className="absolute top-0 bottom-0 w-0.5 z-10"
        style={{
          left: `${position}%`,
          transform: 'translateX(-50%)',
          background: 'linear-gradient(180deg, transparent, #C9A84C 10%, #E8C96A 50%, #C9A84C 90%, transparent)',
          boxShadow: '0 0 12px rgba(201,168,76,0.8)',
        }}
      />

      {/* Handle circular */}
      <motion.div
        className="absolute top-1/2 z-20 flex items-center justify-center rounded-full"
        style={{
          left: `${position}%`,
          transform: 'translate(-50%, -50%)',
          width: 36,
          height: 36,
          background: 'linear-gradient(135deg, #C9A84C, #E8C96A)',
          boxShadow: '0 0 16px rgba(201,168,76,0.6), 0 2px 8px rgba(0,0,0,0.5)',
        }}
        whileHover={{ scale: 1.1 }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M5 8L2 5M2 5L5 2M2 5H14M11 8L14 5M14 5L11 2M14 11L11 14M14 11L11 8M14 11H2" stroke="#1A1A1B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>

      {/* Labels */}
      <div
        className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-manrope font-bold tracking-wider z-10"
        style={{ background: 'rgba(20,20,21,0.8)', color: '#E2E2E2', border: '0.5px solid rgba(201,168,76,0.3)' }}
      >
        {beforeLabel}
      </div>
      <div
        className="absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-manrope font-bold tracking-wider z-10"
        style={{ background: 'rgba(20,20,21,0.8)', color: '#C9A84C', border: '0.5px solid rgba(201,168,76,0.3)' }}
      >
        {afterLabel}
      </div>
    </div>
  );
}
