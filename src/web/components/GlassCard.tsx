import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  strong?: boolean;
  onClick?: () => void;
  animate?: boolean;
  delay?: number;
}

export function GlassCard({ children, className, strong, onClick, animate = true, delay = 0 }: GlassCardProps) {
  const base = strong ? 'glass-card-strong' : 'glass-card';

  if (!animate) {
    return (
      <div
        className={cn(base, 'p-4', className)}
        onClick={onClick}
        style={onClick ? { cursor: 'pointer' } : undefined}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      whileHover={onClick ? { scale: 1.01 } : undefined}
      className={cn(base, 'p-4', className)}
      onClick={onClick}
      style={onClick ? { cursor: 'pointer' } : undefined}
    >
      {children}
    </motion.div>
  );
}
