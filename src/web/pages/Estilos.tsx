import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { ChevronRight, Palette } from 'lucide-react';
import { ESTILOS_INFO, type EstiloVisual } from '../constantes';

const ORDEM: EstiloVisual[] = ['classico', 'contemporaneo', 'romantico', 'boho', 'esportivo', 'rebelde', 'streetwear'];

export function Estilos() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen pb-safe px-4 pt-6" style={{ background: '#1A1A1B' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between mb-6"
      >
        <div>
          <p className="text-xs font-manrope font-semibold tracking-widest" style={{ color: '#C9A84C' }}>
            ARQUÉTIPOS DE IMAGEM
          </p>
          <h1 className="text-2xl font-display font-bold text-white">Estilos Visuais</h1>
        </div>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #141B2D, #1e2a45)', border: '0.5px solid rgba(201,168,76,0.5)' }}
        >
          <Palette size={18} style={{ color: '#C9A84C' }} />
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-xs font-manrope leading-relaxed mb-6"
        style={{ color: '#E2E2E2' }}
      >
        Cada arquétipo é uma linguagem visual completa — cortes, barba, personalidade e propósito reunidos em uma identidade coesa.
      </motion.p>

      {/* Grid de estilos */}
      <div className="flex flex-col gap-3">
        {ORDEM.map((estiloId, i) => {
          const estilo = ESTILOS_INFO[estiloId];
          return (
            <motion.div
              key={estiloId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              onClick={() => navigate(`/estilos/${estiloId}`)}
              className="relative overflow-hidden rounded-2xl cursor-pointer"
              style={{ border: '0.5px solid rgba(201,168,76,0.3)' }}
            >
              {/* Background image */}
              <div className="relative w-full" style={{ height: 120 }}>
                <img
                  src={estilo.imagem}
                  alt={estilo.nome}
                  className="w-full h-full object-cover object-top"
                />
                {/* Overlay gradient */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(90deg, rgba(26,26,27,0.92) 0%, rgba(26,26,27,0.6) 50%, rgba(26,26,27,0.2) 100%)',
                  }}
                />

                {/* Paleta de cores */}
                <div className="absolute top-3 right-3 flex gap-1">
                  {estilo.paleta.slice(0, 4).map((cor, ci) => (
                    <div
                      key={ci}
                      className="w-4 h-4 rounded-full"
                      style={{ background: cor, border: '0.5px solid rgba(255,255,255,0.2)' }}
                    />
                  ))}
                </div>

                {/* Conteúdo */}
                <div className="absolute inset-0 flex items-center px-4 gap-4">
                  <div className="flex-1">
                    <p className="text-[10px] font-manrope font-bold tracking-widest mb-0.5" style={{ color: '#C9A84C' }}>
                      ARQUÉTIPO
                    </p>
                    <h3 className="text-xl font-display font-bold text-white leading-tight">
                      {estilo.nome}
                    </h3>
                    <p className="text-xs font-manrope mt-1 leading-snug" style={{ color: '#E2E2E2' }}>
                      {estilo.tagline}
                    </p>
                    {/* Keywords */}
                    <div className="flex gap-1.5 mt-2 flex-wrap">
                      {estilo.palavrasChave.slice(0, 3).map(kw => (
                        <span
                          key={kw}
                          className="text-[9px] font-manrope font-semibold px-1.5 py-0.5 rounded"
                          style={{ background: 'rgba(201,168,76,0.15)', color: '#C9A84C', border: '0.5px solid rgba(201,168,76,0.3)' }}
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ChevronRight size={16} style={{ color: '#C9A84C', flexShrink: 0 }} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="h-4" />
    </div>
  );
}
