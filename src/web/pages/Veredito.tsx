import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Share2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { CorteIcon } from '../components/CorteIcon';
import { useClientes } from '../hooks/useClientes';
import { gerarVeredito } from '../lib/veredictoEngine';
import {
  CORTES_INFO,
  ESTILOS_INFO,
  FORMATO_ROSTO_LABELS,
  TEMPERAMENTO_LABELS,
  TIPO_FIO_LABELS,
  OBJETIVO_LABELS,
  ESTILO_LABELS,
  type FormatoRosto,
  type Temperamento,
  type TipoFio,
  type ObjetivoImagem,
  type EstiloVisual,
} from '../constantes';
import type { Veredito as VereType } from '../types';

// Imagens de referência de cortes — usando fotos públicas genéricas de cortes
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

// Placeholder silhouette para antes/depois quando não há foto
const PLACEHOLDER_BEFORE = 'https://images.unsplash.com/photo-1493892272-36ce3e9dfb89?w=400&q=80';

export function Veredito() {
  const [, navigate] = useLocation();
  const { id } = useParams<{ id: string }>();
  const { getCliente } = useClientes();

  const [veredito, setVeredito] = useState<VereType | null>(null);
  const [selectedCorte, setSelectedCorte] = useState(0);
  const [showSlider, setShowSlider] = useState(false);
  const [loading, setLoading] = useState(true);

  const cliente = id ? getCliente(id) : null;

  useEffect(() => {
    if (!cliente) return;
    setTimeout(() => {
      const v = gerarVeredito(cliente);
      setVeredito(v);
      setLoading(false);
    }, 1200); // simula análise
  }, [id]);

  if (!cliente) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ background: '#1A1A1B' }}>
        <GlassCard className="text-center">
          <p className="font-manrope text-white mb-3">Cliente não encontrado</p>
          <button onClick={() => navigate('/clientes')} className="btn-gold px-4 py-2 text-sm font-manrope font-bold">
            Voltar
          </button>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-safe px-4 pt-6" style={{ background: '#1A1A1B' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-6"
      >
        <button
          onClick={() => navigate(`/clientes/${id}`)}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(201,168,76,0.3)' }}
        >
          <ArrowLeft size={16} style={{ color: '#E2E2E2' }} />
        </button>
        <div className="flex-1">
          <p className="text-xs font-manrope font-semibold tracking-widest" style={{ color: '#C9A84C' }}>
            ANÁLISE BIOMÉTRICA COMPLETA
          </p>
          <h1 className="text-xl font-display font-bold text-white truncate">
            Veredito — {cliente.nome.split(' ')[0]}
          </h1>
        </div>
        <button
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(201,168,76,0.3)' }}
        >
          <Share2 size={14} style={{ color: '#E2E2E2' }} />
        </button>
      </motion.div>

      {/* Loading */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center min-h-[60vh] gap-6"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="w-16 h-16 rounded-full"
              style={{
                border: '2px solid rgba(201,168,76,0.2)',
                borderTop: '2px solid #C9A84C',
              }}
            />
            <div className="text-center">
              <p className="text-sm font-manrope font-semibold text-white mb-1">Processando Biometria...</p>
              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-xs font-manrope tracking-widest"
                style={{ color: '#C9A84C' }}
              >
                CRUZANDO PERFIL DE VISAGISMO
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Resultado */}
      {!loading && veredito && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-4"
        >
          {/* Perfil resumo */}
          <GlassCard strong delay={0.05}>
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0"
                style={{ border: '0.5px solid rgba(201,168,76,0.4)' }}
              >
                {cliente.fotoBase64 ? (
                  <img src={cliente.fotoBase64} alt={cliente.nome} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-lg font-display font-bold"
                    style={{ background: 'linear-gradient(135deg, #141B2D, #1e2a45)', color: '#C9A84C' }}>
                    {cliente.nome.charAt(0)}
                  </div>
                )}
              </div>
              <div>
                <p className="text-sm font-manrope font-bold text-white">{cliente.nome}</p>
                <p className="text-xs font-manrope" style={{ color: '#E2E2E2' }}>
                  Análise gerada em {new Date().toLocaleDateString('pt-BR')}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {cliente.formatoRosto && (
                <div className="rounded-lg px-2.5 py-1.5" style={{ background: 'rgba(201,168,76,0.08)' }}>
                  <p className="text-[10px] font-manrope" style={{ color: '#C9A84C' }}>ROSTO</p>
                  <p className="text-xs font-manrope font-semibold text-white">{FORMATO_ROSTO_LABELS[cliente.formatoRosto as FormatoRosto]}</p>
                </div>
              )}
              {cliente.temperamento && (
                <div className="rounded-lg px-2.5 py-1.5" style={{ background: 'rgba(201,168,76,0.08)' }}>
                  <p className="text-[10px] font-manrope" style={{ color: '#C9A84C' }}>TEMPERAMENTO</p>
                  <p className="text-xs font-manrope font-semibold text-white">{TEMPERAMENTO_LABELS[cliente.temperamento as Temperamento]}</p>
                </div>
              )}
              {cliente.tipoFio && (
                <div className="rounded-lg px-2.5 py-1.5" style={{ background: 'rgba(201,168,76,0.08)' }}>
                  <p className="text-[10px] font-manrope" style={{ color: '#C9A84C' }}>FIO</p>
                  <p className="text-xs font-manrope font-semibold text-white">{TIPO_FIO_LABELS[cliente.tipoFio as TipoFio]}</p>
                </div>
              )}
              {cliente.objetivoImagem && (
                <div className="rounded-lg px-2.5 py-1.5" style={{ background: 'rgba(201,168,76,0.08)' }}>
                  <p className="text-[10px] font-manrope" style={{ color: '#C9A84C' }}>OBJETIVO</p>
                  <p className="text-xs font-manrope font-semibold text-white">{OBJETIVO_LABELS[cliente.objetivoImagem as ObjetivoImagem]}</p>
                </div>
              )}
            </div>

            {/* Badge Estilo Visual */}
            {(veredito.estiloDetectado || cliente.estiloVisual) && (() => {
              const estiloId = (veredito.estiloDetectado || cliente.estiloVisual) as EstiloVisual;
              const info = ESTILOS_INFO[estiloId];
              if (!info) return null;
              return (
                <div className="mt-3 flex items-center gap-3 rounded-xl p-3 overflow-hidden relative"
                  style={{ background: 'rgba(201,168,76,0.07)', border: '0.5px solid rgba(201,168,76,0.3)' }}>
                  <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={info.imagem} alt={info.nome} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[9px] font-manrope font-semibold uppercase tracking-widest" style={{ color: '#C9A84C' }}>
                      ARQUÉTIPO VISUAL
                    </p>
                    <p className="text-sm font-playfair font-bold text-white">{info.nome}</p>
                    <p className="text-[11px] font-manrope truncate" style={{ color: '#E2E2E299' }}>{info.tagline}</p>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    {info.paleta.slice(0, 3).map((c, i) => (
                      <div key={i} className="w-3 h-3 rounded-full" style={{ background: c }} />
                    ))}
                  </div>
                </div>
              );
            })()}
          </GlassCard>

          {/* Top 3 Cortes */}
          <div>
            <p className="text-xs font-manrope font-semibold tracking-widest mb-3" style={{ color: '#C9A84C' }}>
              TOP 3 CORTES RECOMENDADOS
            </p>

            {/* Seletor de corte */}
            <div className="flex gap-2 mb-3">
              {veredito.cortes.map((corteId, i) => {
                const info = CORTES_INFO[corteId];
                return (
                  <button
                    key={corteId}
                    onClick={() => setSelectedCorte(i)}
                    className="flex-1 py-1.5 px-2 rounded-lg text-center text-[11px] font-manrope font-semibold transition-all"
                    style={{
                      background: selectedCorte === i ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.04)',
                      border: `0.5px solid ${selectedCorte === i ? 'rgba(201,168,76,0.7)' : 'rgba(201,168,76,0.2)'}`,
                      color: selectedCorte === i ? '#C9A84C' : '#E2E2E2',
                    }}
                  >
                    #{i + 1} {info?.nome.split(' ')[0]}
                  </button>
                );
              })}
            </div>

            {/* Detalhe do corte selecionado */}
            <AnimatePresence mode="wait">
              {veredito.cortes[selectedCorte] && (
                <motion.div
                  key={selectedCorte}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <GlassCard strong className="p-0 overflow-hidden">
                    {/* Imagem do corte */}
                    <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
                      <img
                        src={CORTE_IMAGES[veredito.cortes[selectedCorte]] || CORTE_IMAGES.classic_taper}
                        alt={CORTES_INFO[veredito.cortes[selectedCorte]]?.nome}
                        className="w-full h-full object-cover"
                      />
                      <div
                        className="absolute inset-0"
                        style={{ background: 'linear-gradient(to top, rgba(26,26,27,0.9) 0%, transparent 50%)' }}
                      />
                      <div className="absolute bottom-3 left-3 right-3">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{ background: 'rgba(201,168,76,0.2)', border: '0.5px solid rgba(201,168,76,0.5)' }}
                          >
                            <CorteIcon id={CORTES_INFO[veredito.cortes[selectedCorte]]?.iconeId ?? 'scissors'} size={16} />
                          </div>
                          <div>
                            <p className="text-lg font-display font-bold text-white leading-tight">
                              {CORTES_INFO[veredito.cortes[selectedCorte]]?.nome}
                            </p>
                            <p className="text-[10px] font-manrope font-semibold tracking-wider" style={{ color: '#C9A84C' }}>
                              #{selectedCorte + 1} RECOMENDAÇÃO
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 flex flex-col gap-3">
                      <p className="text-sm font-manrope leading-relaxed" style={{ color: '#E2E2E2' }}>
                        {CORTES_INFO[veredito.cortes[selectedCorte]]?.descricao}
                      </p>

                      <div className="rounded-xl p-3" style={{ background: 'rgba(20,27,45,0.8)', border: '0.5px solid rgba(201,168,76,0.2)' }}>
                        <p className="text-[10px] font-manrope font-bold tracking-wider mb-1" style={{ color: '#C9A84C' }}>
                          TÉCNICA DO BARBEIRO
                        </p>
                        <p className="text-xs font-manrope" style={{ color: '#E2E2E2' }}>
                          {CORTES_INFO[veredito.cortes[selectedCorte]]?.tecnica}
                        </p>
                      </div>

                      <div className="rounded-xl p-3" style={{ background: 'rgba(201,168,76,0.05)', border: '0.5px solid rgba(201,168,76,0.2)' }}>
                        <p className="text-[10px] font-manrope font-bold tracking-wider mb-1" style={{ color: '#C9A84C' }}>
                          POR QUE FUNCIONA PARA VOCÊ
                        </p>
                        <p className="text-xs font-manrope" style={{ color: '#E2E2E2' }}>
                          Selecionado com base no rosto {cliente.formatoRosto && FORMATO_ROSTO_LABELS[cliente.formatoRosto as FormatoRosto]} e temperamento {cliente.temperamento && TEMPERAMENTO_LABELS[cliente.temperamento as Temperamento]}.
                          {' '}{veredito.ajusteObjetivo}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Ajuste de fio */}
          <GlassCard delay={0.2}>
            <p className="text-[10px] font-manrope font-bold tracking-wider mb-1" style={{ color: '#C9A84C' }}>
              NOTA TÉCNICA — TIPO DE FIO
            </p>
            <p className="text-xs font-manrope leading-relaxed" style={{ color: '#E2E2E2' }}>
              {veredito.ajusteFio}
            </p>
          </GlassCard>

          {/* Exceções */}
          {veredito.excecoes.length > 0 && (
            <GlassCard delay={0.25}>
              <div className="flex items-start gap-2 mb-2">
                <AlertTriangle size={14} style={{ color: '#F59E0B', flexShrink: 0, marginTop: 1 }} />
                <p className="text-[10px] font-manrope font-bold tracking-wider" style={{ color: '#F59E0B' }}>
                  EXCEÇÕES DE VISAGISMO
                </p>
              </div>
              <div className="flex flex-col gap-2">
                {veredito.excecoes.map((exc, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-xs" style={{ color: '#F59E0B' }}>•</span>
                    <p className="text-xs font-manrope leading-relaxed" style={{ color: '#E2E2E2' }}>{exc}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}

          {/* Slider Antes/Depois */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-manrope font-semibold tracking-widest" style={{ color: '#C9A84C' }}>
                ANTES & DEPOIS
              </p>
              <button
                onClick={() => setShowSlider(!showSlider)}
                className="text-xs font-manrope"
                style={{ color: '#E2E2E2' }}
              >
                {showSlider ? 'Ocultar ↑' : 'Mostrar ↓'}
              </button>
            </div>

            <AnimatePresence>
              {showSlider && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <BeforeAfterSlider
                    beforeSrc={cliente.fotoBase64 || PLACEHOLDER_BEFORE}
                    afterSrc={CORTE_IMAGES[veredito.cortes[selectedCorte]] || CORTE_IMAGES.classic_taper}
                    beforeLabel="ORIGINAL"
                    afterLabel="VEREDITO"
                  />
                  <p className="text-[10px] font-manrope text-center mt-2" style={{ color: 'rgba(226,226,226,0.5)' }}>
                    Arraste a linha dourada para comparar
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CTA final */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="pb-4"
          >
            <button
              onClick={() => navigate('/clientes')}
              className="btn-gold w-full py-3.5 text-sm font-manrope font-bold flex items-center justify-center gap-2"
            >
              <CheckCircle2 size={16} />
              Veredito Concluído
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
