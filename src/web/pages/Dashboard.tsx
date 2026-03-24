import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { Scissors, Plus, ChevronRight, ScanFace, Users, BarChart2, Camera, UserPlus } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { MetricCard } from '../components/MetricCard';
import { NapoleonQuote } from '../components/NapoleonQuote';
import { useClientes } from '../hooks/useClientes';
import { useBarberProfile } from '../hooks/useBarberProfile';

export function Dashboard() {
  const [, navigate] = useLocation();
  const { clientes } = useClientes();
  const { profile } = useBarberProfile();

  const totalVereditos = clientes.reduce((acc, c) => acc + c.totalVereditos, 0);
  const clientesCompletos = clientes.filter(c => c.formatoRosto && c.temperamento && c.tipoFio);
  const nivelAtendimento = clientes.length > 0
    ? Math.round((clientesCompletos.length / clientes.length) * 100)
    : 0;

  const recentClientes = clientes.slice(0, 3);

  return (
    <div
      className="min-h-screen pb-safe px-4 pt-6"
      style={{ background: '#1A1A1B' }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between mb-6"
      >
        <div>
          <p className="text-xs font-manrope font-semibold tracking-widest" style={{ color: '#C9A84C' }}>
            VISIO BARBER STUDIO
          </p>
          <h1 className="text-2xl font-display font-bold text-white mt-1">
            Olá, {profile?.nome ?? 'Barbeiro'}
          </h1>
        </div>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #141B2D, #1e2a45)', border: '0.5px solid rgba(201,168,76,0.5)' }}
        >
          <Scissors size={18} style={{ color: '#C9A84C' }} />
        </div>
      </motion.div>

      {/* Quote Card */}
      <GlassCard className="mb-4" strong delay={0.1}>
        <NapoleonQuote />
      </GlassCard>

      {/* Métricas */}
      <div className="flex gap-3 mb-6">
        <MetricCard label="Vereditos" value={totalVereditos} Icon={ScanFace} delay={0.2} />
        <MetricCard label="Clientes"  value={clientes.length}  Icon={Users}    delay={0.25} />
        <MetricCard label="Nível de Atendimento" value={`${nivelAtendimento}%`} Icon={BarChart2} delay={0.3} />
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.4 }}
        className="mb-6"
      >
        <p className="text-xs font-manrope font-semibold tracking-widest mb-3" style={{ color: '#C9A84C' }}>
          AÇÕES RÁPIDAS
        </p>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/scanner')}
            className="btn-gold py-4 flex flex-col items-center gap-2 rounded-2xl"
          >
            <Camera size={22} style={{ color: '#1A1A1B' }} />
            <span className="text-xs font-manrope font-bold tracking-wider">NOVO SCANNER</span>
          </button>
          <button
            onClick={() => navigate('/clientes/novo')}
            className="btn-navy py-4 flex flex-col items-center gap-2 rounded-2xl"
          >
            <UserPlus size={22} style={{ color: '#C9A84C' }} />
            <span className="text-xs font-manrope font-bold tracking-wider">NOVO CLIENTE</span>
          </button>
        </div>
      </motion.div>

      {/* Clientes recentes */}
      {recentClientes.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-manrope font-semibold tracking-widest" style={{ color: '#C9A84C' }}>
              CLIENTES RECENTES
            </p>
            <button
              onClick={() => navigate('/clientes')}
              className="text-xs font-manrope flex items-center gap-1"
              style={{ color: '#E2E2E2' }}
            >
              Ver todos <ChevronRight size={12} />
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {recentClientes.map((c, i) => (
              <GlassCard
                key={c.id}
                className="flex items-center gap-3 py-3 px-4"
                onClick={() => navigate(`/clientes/${c.id}`)}
                delay={0.45 + i * 0.05}
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-display font-bold flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #141B2D, #1e2a45)', color: '#C9A84C', border: '0.5px solid rgba(201,168,76,0.4)' }}
                >
                  {c.nome.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-manrope font-semibold text-white truncate">{c.nome}</p>
                  <p className="text-xs font-manrope" style={{ color: '#E2E2E2' }}>
                    {c.totalVereditos} veredito{c.totalVereditos !== 1 ? 's' : ''} · {c.temperamento ? c.temperamento.charAt(0).toUpperCase() + c.temperamento.slice(1) : 'Sem perfil'}
                  </p>
                </div>
                <ChevronRight size={14} style={{ color: '#C9A84C' }} />
              </GlassCard>
            ))}
          </div>
        </motion.div>
      )}

      {/* CTA inicial — sem clientes */}
      {clientes.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="mt-8 flex flex-col items-center gap-4"
        >
          <motion.button
            onClick={() => navigate('/scanner')}
            animate={{
              boxShadow: [
                '0 0 0 0 rgba(201,168,76,0)',
                '0 0 0 16px rgba(201,168,76,0.15)',
                '0 0 0 0 rgba(201,168,76,0)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="btn-gold w-16 h-16 rounded-full flex items-center justify-center"
          >
            <Camera size={26} style={{ color: '#1A1A1B' }} />
          </motion.button>
          <p className="text-xs font-manrope text-center" style={{ color: '#E2E2E2' }}>
            Inicie seu primeiro scanner biométrico
          </p>
        </motion.div>
      )}
    </div>
  );
}
