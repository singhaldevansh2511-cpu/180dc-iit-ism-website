import React from 'react';
import {
  Building2,
  Compass,
  Cpu,
  Factory,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Leaf,
  LineChart,
  Megaphone,
  Settings2,
  ShoppingBag,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  LineChart,
  Compass,
  Settings2,
  Leaf,
  Cpu,
  Megaphone,
  ShoppingBag,
  Zap,
  Factory,
  HeartHandshake,
  Landmark,
  Building2,
  GraduationCap,
} as const;

export type IconKey = keyof typeof ICON_MAP;

interface DomainIconProps {
  name: IconKey;
  className?: string;
}

export const DomainIcon: React.FC<DomainIconProps> = ({
  name,
  className = 'h-5 w-5',
}) => {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
};
