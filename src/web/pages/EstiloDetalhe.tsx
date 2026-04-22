import { useLocation, useParams } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft, Palette, Scissors, User, Zap } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import {
  ESTILOS_INFO,
  CORTES_INFO,
  TIPO_FIO_LABELS,
  ESTILO_LABELS,
  TEMPERAMENTO_LABELS,
  type EstiloVisual,
  type TipoFio,
  type Temperamento,
} from '../constantes';

// Imagens de cortes por ID
const CORTE_IMAGES: Record<string, string> = {
  classic_taper: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&q=80',
  high_and_tight: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&q=80',
  undercut_estruturado: 'https://images.unsplash.com/photo-1622288432450-277d0fef5ed6?w=400&q=80',
  textured_crop: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&q=80',
  french_crop: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=80',
  quiff_moderno: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&q=80',
  side_part_classico: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
  ivy_league: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&q=80',
  slick_back: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=400&q=80',
  caesar_cut: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&q=80',
  buzz_cut_texturizado: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=400&q=80',
  crew_cut: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=400&q=80',
  pompadour: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80',
  fohawk: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400&q=80',
  long_top_fade: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
  curtains: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&q=80',
  long_shag: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&q=80',
  wavy_crop: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&q=80',
  shag_texturizado: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80',
  pompadour_suave: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&q=80',
  mohawk_moderno: 'https://images.unsplash.com/photo-1534308143481-c55f00be8bd7?w=400&q=80',
  disconnected_undercut: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400&q=80',
  drop_fade: 'https://images.unsplash.com/photo-1520808663317-647b476a81b9?w=400&q=80',
  high_top_fade: 'https://images.unsplash.com/photo-1583864697784-a0efc8379f70?w=400&q=80',
  waves_360: 'https://images.unsplash.com/photo-1618453292459-37b0d28ac42c?w=400&q=80',
};

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&q=80';

export function EstiloDetalhe() {
  const [, navigate] = useLocation();
  const { id } = useParams<{ id: string }>();

  const estilo = id && ESTILOS_INFO[id as EstiloVisual];

  if (!estilo) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ background: '#1A1A1B' }}>
        <GlassCard className="text-center">
          <p className="font-manrope text-white mb-3">Estilo não encontrado</p>
          <button onClick={() => navigate('/estilos')} className="btn-gold px-4 py-2 text-sm font-manrope font-bold">
            Voltar
          </button>
        </GlassCard>
      </div>
    );
  }

  // Cortes que pertencem a este estilo
  const cortesDoEstilo = Object.entries(CORTES_INFO).filter(([, c]) =>
    c.estilos.includes(estilo.id)
  );

  return (
    <div className="min-h-screen pb-28" style={{ background: '#1A1A1B' }}>
      {/* Hero */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={estilo.imagem}
          alt={estilo.nome}
          className="w-full h-full object-cover"
          onError={e => { (e.target as HTMLImageElement).src = FALLBACK_IMAGE; }}
        />
        {/* gradient overlay */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(26,26,27,0.2) 0%, rgba(26,26,27,0.95) 100%)' }} />

        {/* Back button */}
        <button
          onClick={() => navigate('/estilos')}
          className="absolute top-4 left-4 p-2 rounded-full"
          style={{ background: 'rgba(26,26,27,0.7)', border: '0.5px solid rgba(201,168,76,0.4)' }}
        >
          <ArrowLeft size={18} color="#C9A84C" />
        </button>

        {/* Title */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-5">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs font-manrope font-semibold uppercase tracking-widest mb-1" style={{ color: '#C9A84C' }}>
              Arquétipo Visual
            </p>
            <h1 className="text-3xl font-playfair font-bold text-white">{estilo.nome}</h1>
            <p className="text-sm font-manrope mt-1" style={{ color: '#E2E2E2CC' }}>{estilo.tagline}</p>
          </motion.div>
        </div>
      </div>

      <div className="px-4 pt-5 flex flex-col gap-5">
        {/* Paleta de Cores */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <GlassCard>
            <div className="flex items-center gap-2 mb-3">
              <Palette size={15} color="#C9A84C" />
              <p className="text-xs font-manrope font-semibold uppercase tracking-widest" style={{ color: '#C9A84C' }}>Paleta</p>
            </div>
            <div className="flex gap-3">
              {estilo.paleta.map((cor, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <div
                    className="w-10 h-10 rounded-xl shadow-lg"
                    style={{ background: cor, boxShadow: `0 4px 12px ${cor}40` }}
                  />
                  <span className="text-[9px] font-manrope font-medium" style={{ color: '#E2E2E299' }}>{cor}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Descrição */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <GlassCard>
            <p className="text-sm font-manrope leading-relaxed" style={{ color: '#E2E2E2CC' }}>
              {estilo.descricao}
            </p>
          </GlassCard>
        </motion.div>

        {/* Personalidade */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <GlassCard>
            <div className="flex items-center gap-2 mb-3">
              <User size={15} color="#C9A84C" />
              <p className="text-xs font-manrope font-semibold uppercase tracking-widest" style={{ color: '#C9A84C' }}>Perfil de Personalidade</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {estilo.personalidade.map(t => (
                <span key={t} className="px-2.5 py-1 rounded-full text-xs font-manrope font-semibold"
                  style={{ background: 'rgba(201,168,76,0.12)', border: '0.5px solid rgba(201,168,76,0.4)', color: '#C9A84C' }}>
                  {t}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {estilo.palavrasChave.map(p => (
                <span key={p} className="px-2 py-0.5 rounded text-[11px] font-manrope"
                  style={{ background: 'rgba(255,255,255,0.05)', color: '#E2E2E299' }}>
                  #{p.toLowerCase().replace(/ /g, '')}
                </span>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Tipo de Fio Ideal */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <GlassCard>
            <div className="flex items-center gap-2 mb-3">
              <Zap size={15} color="#C9A84C" />
              <p className="text-xs font-manrope font-semibold uppercase tracking-widest" style={{ color: '#C9A84C' }}>Tipo de Fio Ideal</p>
            </div>
            <div className="flex flex-col gap-2">
              {estilo.fiosIdeais.map(fio => (
                <div key={fio} className="flex items-center gap-2 py-1.5 px-3 rounded-lg"
                  style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: '#C9A84C' }} />
                  <span className="text-xs font-manrope" style={{ color: '#E2E2E2CC' }}>
                    {TIPO_FIO_LABELS[fio as TipoFio] || fio}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Temperamentos Afinados */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}>
          <GlassCard>
            <div className="flex items-center gap-2 mb-3">
              <User size={15} color="#C9A84C" />
              <p className="text-xs font-manrope font-semibold uppercase tracking-widest" style={{ color: '#C9A84C' }}>Temperamentos Afinados</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {estilo.temperamentosAfinados.map(t => (
                <span key={t} className="px-3 py-1.5 rounded-full text-xs font-manrope font-semibold"
                  style={{ background: 'rgba(26,82,118,0.3)', border: '0.5px solid rgba(26,82,118,0.6)', color: '#5DADE2' }}>
                  {TEMPERAMENTO_LABELS[t as Temperamento] || t}
                </span>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Barba Sugerida */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <GlassCard>
            <p className="text-xs font-manrope font-semibold uppercase tracking-widest mb-2" style={{ color: '#C9A84C' }}>
              Barba Sugerida
            </p>
            <p className="text-sm font-manrope" style={{ color: '#E2E2E2CC' }}>{estilo.barbaSugerida}</p>
          </GlassCard>
        </motion.div>

        {/* Cortes do Estilo */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <div className="flex items-center gap-2 mb-3">
            <Scissors size={15} color="#C9A84C" />
            <p className="text-xs font-manrope font-semibold uppercase tracking-widest" style={{ color: '#C9A84C' }}>
              Cortes do Estilo ({cortesDoEstilo.length})
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {cortesDoEstilo.map(([corteId, corte], i) => (
              <motion.div
                key={corteId}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.05 }}
              >
                <GlassCard className="!p-0 overflow-hidden">
                  <div className="flex gap-0">
                    <div className="w-24 h-24 flex-shrink-0">
                      <img
                        src={CORTE_IMAGES[corteId] || FALLBACK_IMAGE}
                        alt={corte.nome}
                        className="w-full h-full object-cover"
                        onError={e => { (e.target as HTMLImageElement).src = FALLBACK_IMAGE; }}
                      />
                    </div>
                    <div className="flex-1 p-3 flex flex-col justify-between">
                      <div>
                        <p className="text-sm font-manrope font-bold text-white">{corte.nome}</p>
                        <p className="text-[10px] font-manrope mt-0.5" style={{ color: '#C9A84C99' }}>{corte.nomeEN}</p>
                        <p className="text-xs font-manrope mt-1 leading-snug line-clamp-2" style={{ color: '#E2E2E299' }}>
                          {corte.descricao}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {corte.estilos.map(e => (
                          <span key={e} className="text-[9px] px-1.5 py-0.5 rounded font-manrope"
                            style={{ background: 'rgba(201,168,76,0.1)', color: '#C9A84C88' }}>
                            {ESTILO_LABELS[e]}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Botão Aplicar ao Cliente */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <button
            onClick={() => navigate('/clientes/novo?estilo=' + estilo.id)}
            className="btn-gold w-full py-4 text-sm font-manrope font-bold flex items-center justify-center gap-2"
          >
            <Scissors size={16} />
            Aplicar a um Cliente
          </button>
        </motion.div>
      </div>
    </div>
  );
}
