import {
  Scissors, Shield, Layers, Wind, Minus, TrendingUp,
  AlignLeft, GraduationCap, ArrowRight, Square, Zap,
  Box, Crown, ChevronsUp, BarChart2, Columns, Feather,
  Activity, ArrowDown, RefreshCw,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  scissors: Scissors, shield: Shield, layers: Layers, wind: Wind,
  minus: Minus, 'trending-up': TrendingUp, 'align-left': AlignLeft,
  'graduation-cap': GraduationCap, 'arrow-right': ArrowRight, square: Square,
  zap: Zap, box: Box, crown: Crown, 'chevrons-up': ChevronsUp,
  'bar-chart-2': BarChart2, columns: Columns, feather: Feather,
  activity: Activity, 'arrow-down': ArrowDown, 'refresh-cw': RefreshCw,
};

interface CorteIconProps {
  id: string;
  size?: number;
  color?: string;
}

export function CorteIcon({ id, size = 18, color = '#C9A84C' }: CorteIconProps) {
  const Icon = ICON_MAP[id] ?? Scissors;
  return <Icon size={size} style={{ color }} />;
}
