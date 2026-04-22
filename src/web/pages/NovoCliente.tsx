import { useState, useEffect } from 'react';
import { useLocation, useParams, useSearch } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Scissors, Check, X as XIcon, CheckCircle2 } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { useClientes } from '../hooks/useClientes';
import {
  FORMATO_ROSTO_LABELS,
  TEMPERAMENTO_LABELS,
  TEMPERAMENTO_DESC,
  TIPO_FIO_LABELS,
  OBJETIVO_LABELS,
  ESTILO_LABELS,
  type FormatoRosto,
  type Temperamento,
  type TipoFio,
  type ObjetivoImagem,
  type EstiloVisual,
} from '../constantes';
import type { Cliente } from '../types';

type FormData = {
  nome: string;
  whatsapp: string;
  dataNascimento: string;
  formatoRosto: FormatoRosto | '';
  temperamento: Temperamento | '';
  tipoFio: TipoFio | '';
  objetivoImagem: ObjetivoImagem | '';
  estiloVisual: EstiloVisual | '';
  fotoBase64: string;
};

// Grupos de TipoFio para exibição
const TIPO_FIO_GRUPOS: { grupo: string; tipos: TipoFio[] }[] = [
  { grupo: 'Liso', tipos: ['liso_1a', 'liso_1b'] },
  { grupo: 'Ondulado', tipos: ['ondulado_2a', 'ondulado_2b', 'ondulado_2c'] },
  { grupo: 'Crespo', tipos: ['crespo_3a', 'crespo_3b', 'crespo_3c'] },
  { grupo: 'Afro', tipos: ['afro_4a', 'afro_4b', 'afro_4c'] },
];

function maskWhatsApp(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 11) return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  return value;
}

function OptionGrid<T extends string>({
  options,
  value,
  onChange,
  labelMap,
  descMap,
}: {
  options: T[];
  value: T | '';
  onChange: (v: T) => void;
  labelMap: Record<string, string>;
  descMap?: Record<string, string>;
}) {
  return (
    <div className={`grid gap-2 ${descMap ? 'grid-cols-1' : 'grid-cols-2'}`}>
      {options.map(opt => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className="py-2.5 px-3 rounded-xl text-left transition-all duration-200"
          style={{
            background: value === opt ? 'rgba(201,168,76,0.15)' : 'rgba(255,255,255,0.04)',
            border: `0.5px solid ${value === opt ? 'rgba(201,168,76,0.7)' : 'rgba(201,168,76,0.2)'}`,
          }}
        >
          <span
            className="text-sm font-manrope font-semibold block"
            style={{ color: value === opt ? '#C9A84C' : '#FFFFFF' }}
          >
            {labelMap[opt]}
          </span>
          {descMap && (
            <span className="text-xs font-manrope" style={{ color: '#E2E2E2' }}>
              {descMap[opt]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

export function NovoCliente() {
  const [, navigate] = useLocation();
  const { id } = useParams<{ id: string }>();
  const { addCliente, updateCliente, getCliente, incrementVereditos } = useClientes();
  const isEdit = !!id && id !== 'novo';

  const search = useSearch();
  const estiloParam = new URLSearchParams(search).get('estilo') as EstiloVisual | null;

  const [form, setForm] = useState<FormData>({
    nome: '',
    whatsapp: '',
    dataNascimento: '',
    formatoRosto: '',
    temperamento: '',
    tipoFio: '',
    objetivoImagem: '',
    estiloVisual: estiloParam || '',
    fotoBase64: '',
  });

  const [saved, setSaved] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);

  useEffect(() => {
    // Carregar foto do scanner
    const photo = sessionStorage.getItem('visio_scanner_photo');
    if (photo) {
      setForm(prev => ({ ...prev, fotoBase64: photo }));
      sessionStorage.removeItem('visio_scanner_photo');
    }

    // Carregar dados se edição
    if (isEdit && id) {
      const cliente = getCliente(id);
      if (cliente) {
        setForm({
          nome: cliente.nome,
          whatsapp: cliente.whatsapp,
          dataNascimento: cliente.dataNascimento,
          formatoRosto: (cliente.formatoRosto as FormatoRosto) || '',
          temperamento: (cliente.temperamento as Temperamento) || '',
          tipoFio: (cliente.tipoFio as TipoFio) || '',
          objetivoImagem: (cliente.objetivoImagem as ObjetivoImagem) || '',
          estiloVisual: (cliente.estiloVisual as EstiloVisual) || '',
          fotoBase64: cliente.fotoBase64 || '',
        });
        setSavedId(id);
      }
    }
  }, [id, isEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nome.trim()) return;

    const payload = {
      nome: form.nome.trim(),
      whatsapp: form.whatsapp,
      dataNascimento: form.dataNascimento,
      formatoRosto: (form.formatoRosto as FormatoRosto) || undefined,
      temperamento: (form.temperamento as Temperamento) || undefined,
      tipoFio: (form.tipoFio as TipoFio) || undefined,
      objetivoImagem: (form.objetivoImagem as ObjetivoImagem) || undefined,
      estiloVisual: (form.estiloVisual as EstiloVisual) || undefined,
      fotoBase64: form.fotoBase64 || undefined,
    };

    if (isEdit && id) {
      updateCliente(id, payload);
      setSavedId(id);
    } else {
      const novo = addCliente(payload);
      setSavedId(novo.id);
    }
    setSaved(true);
  };

  const handleVeredito = () => {
    if (!savedId) return;
    incrementVereditos(savedId);
    navigate(`/veredito/${savedId}`);
  };

  const isProfileComplete = form.formatoRosto && form.temperamento && form.tipoFio && form.objetivoImagem;

  return (
    <div className="min-h-screen pb-safe px-4 pt-6" style={{ background: '#1A1A1B' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-6"
      >
        <button
          onClick={() => navigate('/clientes')}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(201,168,76,0.3)' }}
        >
          <ArrowLeft size={16} style={{ color: '#E2E2E2' }} />
        </button>
        <div>
          <p className="text-xs font-manrope font-semibold tracking-widest" style={{ color: '#C9A84C' }}>
            {isEdit ? 'EDITAR PRONTUÁRIO' : 'NOVO PRONTUÁRIO'}
          </p>
          <h1 className="text-xl font-display font-bold text-white">
            {isEdit ? 'Atualizar Cliente' : 'Novo Cliente'}
          </h1>
        </div>
      </motion.div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Foto */}
        {form.fotoBase64 && (
          <GlassCard delay={0.05} className="p-3">
            <div className="flex items-center gap-3">
              <img
                src={form.fotoBase64}
                alt="Scanner"
                className="w-14 h-14 rounded-xl object-cover"
                style={{ border: '0.5px solid rgba(201,168,76,0.4)' }}
              />
              <div>
                <p className="text-xs font-manrope font-semibold" style={{ color: '#C9A84C' }}>BIOMETRIA VINCULADA</p>
                <p className="text-xs font-manrope" style={{ color: '#E2E2E2' }}>Foto do scanner capturada</p>
              </div>
              <button
                type="button"
                onClick={() => setForm(prev => ({ ...prev, fotoBase64: '' }))}
                className="ml-auto w-6 h-6 flex items-center justify-center rounded-full"
                style={{ background: 'rgba(239,68,68,0.15)', border: '0.5px solid rgba(239,68,68,0.3)' }}
              >
                <XIcon size={11} style={{ color: 'rgba(239,68,68,0.8)' }} />
              </button>
            </div>
          </GlassCard>
        )}

        {/* Dados pessoais */}
        <GlassCard delay={0.1} strong className="flex flex-col gap-4">
          <p className="text-xs font-manrope font-semibold tracking-widest" style={{ color: '#C9A84C' }}>
            DADOS PESSOAIS
          </p>

          <div>
            <label className="text-xs font-manrope font-semibold mb-1.5 block" style={{ color: '#E2E2E2' }}>Nome completo *</label>
            <input
              type="text"
              value={form.nome}
              onChange={e => setForm(prev => ({ ...prev, nome: e.target.value }))}
              placeholder="Nome do cliente"
              required
              className="w-full bg-transparent border rounded-xl px-3 py-2.5 text-sm font-manrope text-white outline-none"
              style={{ border: '0.5px solid rgba(201,168,76,0.3)' }}
            />
          </div>

          <div>
            <label className="text-xs font-manrope font-semibold mb-1.5 block" style={{ color: '#E2E2E2' }}>WhatsApp</label>
            <input
              type="tel"
              value={form.whatsapp}
              onChange={e => setForm(prev => ({ ...prev, whatsapp: maskWhatsApp(e.target.value) }))}
              placeholder="(11) 99999-9999"
              className="w-full bg-transparent border rounded-xl px-3 py-2.5 text-sm font-manrope text-white outline-none"
              style={{ border: '0.5px solid rgba(201,168,76,0.3)' }}
            />
          </div>

          <div>
            <label className="text-xs font-manrope font-semibold mb-1.5 block" style={{ color: '#E2E2E2' }}>Data de Nascimento</label>
            <input
              type="date"
              value={form.dataNascimento}
              onChange={e => setForm(prev => ({ ...prev, dataNascimento: e.target.value }))}
              className="w-full bg-transparent border rounded-xl px-3 py-2.5 text-sm font-manrope text-white outline-none"
              style={{ border: '0.5px solid rgba(201,168,76,0.3)', colorScheme: 'dark' }}
            />
          </div>
        </GlassCard>

        {/* Visagismo */}
        <GlassCard delay={0.2} strong className="flex flex-col gap-4">
          <p className="text-xs font-manrope font-semibold tracking-widest" style={{ color: '#C9A84C' }}>
            ANÁLISE DE VISAGISMO
          </p>

          {/* Formato de Rosto */}
          <div>
            <label className="text-xs font-manrope font-semibold mb-2 block" style={{ color: '#E2E2E2' }}>Formato de Rosto</label>
            <OptionGrid
              options={Object.keys(FORMATO_ROSTO_LABELS) as FormatoRosto[]}
              value={form.formatoRosto}
              onChange={v => setForm(prev => ({ ...prev, formatoRosto: v }))}
              labelMap={FORMATO_ROSTO_LABELS}
            />
          </div>

          {/* Temperamento */}
          <div>
            <label className="text-xs font-manrope font-semibold mb-2 block" style={{ color: '#E2E2E2' }}>Temperamento</label>
            <OptionGrid
              options={['colerico', 'sanguineo', 'melancolico', 'fleumatico'] as Temperamento[]}
              value={form.temperamento}
              onChange={v => setForm(prev => ({ ...prev, temperamento: v }))}
              labelMap={TEMPERAMENTO_LABELS}
              descMap={TEMPERAMENTO_DESC}
            />
          </div>

          {/* Tipo de Fio — grouped */}
          <div>
            <label className="text-xs font-manrope font-semibold mb-2 block" style={{ color: '#E2E2E2' }}>Tipo de Fio</label>
            <div className="flex flex-col gap-3">
              {TIPO_FIO_GRUPOS.map(({ grupo, tipos }) => (
                <div key={grupo}>
                  <p className="text-[10px] font-manrope font-semibold uppercase tracking-widest mb-1.5 pl-1" style={{ color: '#C9A84C88' }}>
                    {grupo}
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {tipos.map(tipo => (
                      <button
                        key={tipo}
                        type="button"
                        onClick={() => setForm(prev => ({ ...prev, tipoFio: tipo }))}
                        className="py-2 px-3 rounded-xl text-left transition-all duration-200"
                        style={{
                          background: form.tipoFio === tipo ? 'rgba(201,168,76,0.15)' : 'rgba(255,255,255,0.04)',
                          border: `0.5px solid ${form.tipoFio === tipo ? 'rgba(201,168,76,0.7)' : 'rgba(201,168,76,0.2)'}`,
                        }}
                      >
                        <span className="text-sm font-manrope font-semibold"
                          style={{ color: form.tipoFio === tipo ? '#C9A84C' : '#FFFFFF' }}>
                          {TIPO_FIO_LABELS[tipo]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Objetivo de Imagem */}
          <div>
            <label className="text-xs font-manrope font-semibold mb-2 block" style={{ color: '#E2E2E2' }}>Objetivo de Imagem</label>
            <OptionGrid
              options={['executivo', 'casual', 'artistico', 'esportivo'] as ObjetivoImagem[]}
              value={form.objetivoImagem}
              onChange={v => setForm(prev => ({ ...prev, objetivoImagem: v }))}
              labelMap={OBJETIVO_LABELS}
            />
          </div>

          {/* Estilo Visual */}
          <div>
            <label className="text-xs font-manrope font-semibold mb-2 block" style={{ color: '#E2E2E2' }}>Estilo Visual</label>
            <p className="text-xs font-manrope mb-2" style={{ color: '#E2E2E299' }}>Arquétipo de imagem do cliente (opcional)</p>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(ESTILO_LABELS) as EstiloVisual[]).map(estilo => (
                <button
                  key={estilo}
                  type="button"
                  onClick={() => setForm(prev => ({
                    ...prev,
                    estiloVisual: prev.estiloVisual === estilo ? '' : estilo,
                  }))}
                  className="py-2.5 px-3 rounded-xl text-left transition-all duration-200"
                  style={{
                    background: form.estiloVisual === estilo ? 'rgba(201,168,76,0.15)' : 'rgba(255,255,255,0.04)',
                    border: `0.5px solid ${form.estiloVisual === estilo ? 'rgba(201,168,76,0.7)' : 'rgba(201,168,76,0.2)'}`,
                  }}
                >
                  <span className="text-sm font-manrope font-semibold"
                    style={{ color: form.estiloVisual === estilo ? '#C9A84C' : '#FFFFFF' }}>
                    {ESTILO_LABELS[estilo]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="flex flex-col gap-3 pb-4"
        >
          <button
            type="submit"
            className="btn-navy w-full py-3.5 text-sm font-manrope font-bold flex items-center justify-center gap-2"
          >
            <Save size={16} />
            {saved
            ? <><CheckCircle2 size={16} /> Prontuário Salvo</>
            : isEdit
              ? 'Atualizar Prontuário'
              : 'Salvar Prontuário'
          }
          </button>

          {(saved || (isEdit && savedId)) && isProfileComplete && (
            <motion.button
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              type="button"
              onClick={handleVeredito}
              className="btn-gold w-full py-3.5 text-sm font-manrope font-bold flex items-center justify-center gap-2"
            >
              <Scissors size={16} />
              Gerar Veredito IA
            </motion.button>
          )}
        </motion.div>
      </form>
    </div>
  );
}
