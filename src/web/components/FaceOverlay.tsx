import { motion } from 'framer-motion';

export function FaceOverlay() {
  const PHI = 1.618;

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Proporção áurea — grade de linhas */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.2 }}
      >
        {/* Linhas verticais proporção áurea */}
        <line x1="38.2" y1="0" x2="38.2" y2="100" stroke="#C9A84C" strokeWidth="0.3" />
        <line x1="61.8" y1="0" x2="61.8" y2="100" stroke="#C9A84C" strokeWidth="0.3" />
        {/* Linhas horizontais proporção áurea */}
        <line x1="0" y1="38.2" x2="100" y2="38.2" stroke="#C9A84C" strokeWidth="0.3" />
        <line x1="0" y1="61.8" x2="100" y2="61.8" stroke="#C9A84C" strokeWidth="0.3" />
        {/* Oval central de mapeamento */}
        <ellipse cx="50" cy="50" rx="24" ry="30" fill="none" stroke="#C9A84C" strokeWidth="0.5" />
        {/* Pontos de mapeamento facial */}
        <circle cx="38.2" cy="38.2" r="0.8" fill="#C9A84C" />
        <circle cx="61.8" cy="38.2" r="0.8" fill="#C9A84C" />
        <circle cx="50" cy="25" r="0.8" fill="#C9A84C" />
        <circle cx="50" cy="75" r="0.8" fill="#C9A84C" />
        <circle cx="38.2" cy="61.8" r="0.8" fill="#C9A84C" />
        <circle cx="61.8" cy="61.8" r="0.8" fill="#C9A84C" />
        {/* Espiral de Fibonacci — simplificada */}
        <path
          d="M50,20 Q80,20 80,50 Q80,80 50,80 Q30,80 30,65"
          fill="none"
          stroke="#C9A84C"
          strokeWidth="0.4"
          opacity="0.5"
        />
      </svg>

      {/* Laser scan pulsante */}
      <motion.div
        className="laser-line absolute left-0 right-0"
        animate={{
          top: ['10%', '90%', '10%'],
        }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Cantos da interface de scan */}
      {/* Top-left */}
      <div className="absolute top-6 left-6 w-8 h-8" style={{ borderTop: '2px solid #C9A84C', borderLeft: '2px solid #C9A84C' }} />
      {/* Top-right */}
      <div className="absolute top-6 right-6 w-8 h-8" style={{ borderTop: '2px solid #C9A84C', borderRight: '2px solid #C9A84C' }} />
      {/* Bottom-left */}
      <div className="absolute bottom-6 left-6 w-8 h-8" style={{ borderBottom: '2px solid #C9A84C', borderLeft: '2px solid #C9A84C' }} />
      {/* Bottom-right */}
      <div className="absolute bottom-6 right-6 w-8 h-8" style={{ borderBottom: '2px solid #C9A84C', borderRight: '2px solid #C9A84C' }} />

      {/* Texto de status */}
      <div
        className="absolute bottom-10 left-0 right-0 flex justify-center"
      >
        <motion.span
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-xs font-manrope font-semibold tracking-widest"
          style={{ color: '#C9A84C' }}
        >
          MAPEANDO PROPORÇÕES...
        </motion.span>
      </div>
    </div>
  );
}
