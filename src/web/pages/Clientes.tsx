import { useState } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, ChevronRight, Trash2, CheckCircle2, UserX } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { useClientes } from '../hooks/useClientes';
import { TEMPERAMENTO_LABELS, FORMATO_ROSTO_LABELS } from '../constantes';
import type { FormatoRosto, Temperamento } from '../constantes';

export function Clientes() {
  const [, navigate] = useLocation();
  const { clientes, deleteCliente } = useClientes();
  const [search, setSearch] = useState('');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const filtered = clientes.filter(c =>
    c.nome.toLowerCase().includes(search.toLowerCase()) ||
    c.whatsapp.includes(search)
  );

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirmDelete === id) {
      deleteCliente(id);
      setConfirmDelete(null);
    } else {
      setConfirmDelete(id);
      setTimeout(() => setConfirmDelete(null), 3000);
    }
  };

  const calcAge = (dob: string) => {
    if (!dob) return null;
    const diff = Date.now() - new Date(dob).getTime();
    return Math.floor(diff / (365.25 * 24 * 3600 * 1000));
  };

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
          <p className="text-xs font-manrope font-semibold tracking-widest" style={{ color: '#C9A84C' }}>PRONTUÁRIOS</p>
          <h1 className="text-2xl font-display font-bold text-white">Clientes</h1>
        </div>
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={() => navigate('/clientes/novo')}
          className="w-10 h-10 rounded-full flex items-center justify-center btn-gold"
        >
          <Plus size={18} />
        </motion.button>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="relative mb-5"
      >
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#C9A84C' }} />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar por nome ou WhatsApp..."
          className="w-full pl-9 pr-4 py-3 rounded-xl text-sm font-manrope text-white outline-none"
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '0.5px solid rgba(201,168,76,0.3)',
          }}
        />
      </motion.div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-4 mb-5"
      >
        <span className="text-xs font-manrope" style={{ color: '#E2E2E2' }}>
          {filtered.length} cliente{filtered.length !== 1 ? 's' : ''}
        </span>
        {search && (
          <button
            onClick={() => setSearch('')}
            className="text-xs font-manrope"
            style={{ color: '#C9A84C' }}
          >
            Limpar filtro
          </button>
        )}
      </motion.div>

      {/* Client list */}
      <AnimatePresence>
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center gap-4 mt-20"
          >
            <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: 'rgba(201,168,76,0.08)', border: '0.5px solid rgba(201,168,76,0.2)' }}>
              <UserX size={28} style={{ color: '#C9A84C', opacity: 0.6 }} />
            </div>
            <p className="text-sm font-manrope text-center" style={{ color: '#E2E2E2' }}>
              {search ? 'Nenhum cliente encontrado' : 'Nenhum cliente cadastrado ainda'}
            </p>
            {!search && (
              <button
                onClick={() => navigate('/clientes/novo')}
                className="btn-gold px-6 py-2.5 text-sm font-manrope font-bold"
              >
                Cadastrar Primeiro Cliente
              </button>
            )}
          </motion.div>
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map((c, i) => {
              const age = calcAge(c.dataNascimento);
              const isComplete = !!(c.formatoRosto && c.temperamento && c.tipoFio && c.objetivoImagem);
              return (
                <GlassCard
                  key={c.id}
                  className="flex items-center gap-3 py-3 px-4"
                  onClick={() => navigate(`/clientes/${c.id}`)}
                  delay={i * 0.04}
                >
                  {/* Avatar */}
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center text-base font-display font-bold flex-shrink-0 overflow-hidden"
                    style={{ border: '0.5px solid rgba(201,168,76,0.4)' }}
                  >
                    {c.fotoBase64 ? (
                      <img src={c.fotoBase64} alt={c.nome} className="w-full h-full object-cover" />
                    ) : (
                      <div style={{ background: 'linear-gradient(135deg, #141B2D, #1e2a45)', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9A84C' }}>
                        {c.nome.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-manrope font-semibold text-white truncate">{c.nome}</p>
                      {isComplete && (
                        <CheckCircle2 size={13} style={{ color: '#C9A84C', flexShrink: 0 }} />
                      )}
                    </div>
                    <p className="text-xs font-manrope truncate" style={{ color: '#E2E2E2' }}>
                      {age ? `${age} anos · ` : ''}
                      {c.temperamento ? TEMPERAMENTO_LABELS[c.temperamento as Temperamento] : 'Sem temperamento'}
                      {c.formatoRosto ? ` · ${FORMATO_ROSTO_LABELS[c.formatoRosto as FormatoRosto]}` : ''}
                    </p>
                    <p className="text-xs font-manrope" style={{ color: 'rgba(226,226,226,0.5)' }}>
                      {c.totalVereditos} veredito{c.totalVereditos !== 1 ? 's' : ''}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={e => handleDelete(c.id, e)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                      style={{
                        background: confirmDelete === c.id ? 'rgba(239,68,68,0.2)' : 'rgba(255,255,255,0.04)',
                        border: `0.5px solid ${confirmDelete === c.id ? 'rgba(239,68,68,0.5)' : 'rgba(201,168,76,0.2)'}`,
                      }}
                    >
                      <Trash2 size={12} style={{ color: confirmDelete === c.id ? '#ef4444' : '#E2E2E2' }} />
                    </button>
                    <ChevronRight size={14} style={{ color: '#C9A84C' }} />
                  </div>
                </GlassCard>
              );
            })}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
