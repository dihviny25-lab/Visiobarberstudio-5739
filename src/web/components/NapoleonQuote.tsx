import { motion } from 'framer-motion';
import { NAPOLEON_HILL_FRASES } from '../constantes';

export function NapoleonQuote() {
  // Rotaciona por dia
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  const frase = NAPOLEON_HILL_FRASES[dayOfYear % NAPOLEON_HILL_FRASES.length];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.8 }}
      className="flex items-start gap-3"
    >
      <span
        className="text-3xl font-display leading-none mt-1"
        style={{ color: '#C9A84C', opacity: 0.5 }}
      >
        "
      </span>
      <p
        className="text-sm font-manrope italic leading-relaxed flex-1"
        style={{ color: '#E2E2E2' }}
      >
        {frase}
        <span
          className="block text-xs mt-1 not-italic font-semibold"
          style={{ color: '#C9A84C' }}
        >
          — Napoleon Hill
        </span>
      </p>
    </motion.div>
  );
}
