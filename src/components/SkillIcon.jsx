import { FlaskConical, ChartNoAxesCombined, PanelsTopLeft, Hammer } from 'lucide-react';

const icons = { research: FlaskConical, industry: ChartNoAxesCombined, product: PanelsTopLeft, craft: Hammer };

export default function SkillIcon({ id, size = 28 }) {
  const Icon = icons[id];
  return <Icon size={size} strokeWidth={1.55} aria-hidden="true" />;
}
