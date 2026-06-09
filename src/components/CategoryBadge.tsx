import clsx from 'clsx';
import { Utensils, Home, Stethoscope, DollarSign } from 'lucide-react';
import type { HelpCategory } from '@/types';

type CategoryBadgeProps = {
  category: HelpCategory;
};

const categoryConfig: Record<HelpCategory, { icon: any; classes: string }> = {
  Food: { icon: Utensils, classes: 'bg-orange-100 text-orange-700' },
  Shelter: { icon: Home, classes: 'bg-purple-100 text-purple-700' },
  Medical: { icon: Stethoscope, classes: 'bg-red-100 text-red-700' },
  Financial: { icon: DollarSign, classes: 'bg-green-100 text-green-700' },
};

export default function CategoryBadge({ category }: CategoryBadgeProps) {
  const config = categoryConfig[category];
  const Icon = config.icon;
  return (
    <span className={clsx('inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold', config.classes)}>
      <Icon className="w-3 h-3" />
      {category}
    </span>
  );
}
