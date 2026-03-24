import { useState } from 'react';
import { motion } from 'framer-motion';
import { Scissors } from 'lucide-react';
import { useBarberProfile } from '../hooks/useBarberProfile';

export function Onboarding({ onComplete }: { onComplete: () => void }) {
  const [nome, setNome] = useState('');
  const { saveProfile } = useBarberProfile();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim()) return;
    saveProfile({ nome: nome.trim(), nivel: 'Master' });
    onComplete();
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6"
      style={{ background: '#1A1A1B' }}
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center justify-center mb-5"
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #141B2D, #1e2a45)',
              border: '0.5px solid rgba(201,168,76,0.5)',
              boxShadow: '0 0 24px rgba(201,168,76,0.2)',
            }}
          >
            <Scissors size={28} style={{ color: '#C9A84C' }} />
          </div>
        </motion.div>
        <h1 className="text-4xl font-display font-bold text-white mb-2">
          Visio <span style={{ color: '#C9A84C' }}>Barber</span>
        </h1>
        <p className="text-sm font-manrope" style={{ color: '#E2E2E2' }}>
          Consultoria de Imagem & Visagismo
        </p>
      </motion.div>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        onSubmit={handleSubmit}
        className="w-full max-w-sm"
      >
        <div className="glass-card-strong p-6">
          <p
            className="text-xs font-manrope font-semibold tracking-widest mb-4"
            style={{ color: '#C9A84C' }}
          >
            COMO PODEMOS TE CHAMAR?
          </p>
          <input
            type="text"
            value={nome}
            onChange={e => setNome(e.target.value)}
            placeholder="Seu nome de barbeiro"
            autoFocus
            className="w-full bg-transparent border-0 border-b text-white text-lg font-manrope mb-6 pb-2 outline-none placeholder:text-white/30"
            style={{ borderBottomColor: 'rgba(201,168,76,0.4)' }}
          />
          <button
            type="submit"
            disabled={!nome.trim()}
            className="btn-gold w-full py-3 text-sm font-manrope font-bold tracking-wider disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ENTRAR NO STUDIO
          </button>
        </div>

        <p
          className="text-center text-xs font-manrope mt-4"
          style={{ color: 'rgba(226,226,226,0.4)' }}
        >
          Seus dados ficam salvos localmente no seu dispositivo
        </p>
      </motion.form>
    </div>
  );
}
