import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  Icon: LucideIcon;
  delay?: number;
}

export function MetricCard({ label, value, Icon, delay = 0 }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      className="glass-card flex-1 p-4 flex flex-col items-center gap-2"
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center"
        style={{ background: 'rgba(201,168,76,0.1)', border: '0.5px solid rgba(201,168,76,0.3)' }}
      >
        <Icon size={16} style={{ color: '#C9A84C' }} />
      </div>
      <span
        className="text-2xl font-display font-bold"
        style={{ color: '#C9A84C' }}
      >
        {value}
      </span>
      <span
        className="text-[11px] font-manrope text-center leading-tight"
        style={{ color: '#E2E2E2' }}
      >
        {label}
      </span>
    </motion.div>
  );
}
