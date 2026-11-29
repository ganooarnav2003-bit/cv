export type Category = 'Modern' | 'Minimal' | 'Creative' | 'Executive' | 'Professional';

export const CATEGORIES: Category[] = ['Modern', 'Minimal', 'Creative', 'Executive', 'Professional'];

export type Template = {
  id: string;
  name: string;
  category: Category;
  accent: string;
};

const NAME_POOL = [
  'Modern Minimal', 'Classic Professional', 'Creative Edge', 'Executive Suite', 'Clean Slate',
  'Bold Statement', 'Simple Focus', 'Fresh Start', 'Sharp Lines', 'Elegant Grid',
  'Timeline Pro', 'Corner Accent', 'Two Column', 'Sidebar Classic', 'Monochrome',
  'Color Block', 'Soft Serif', 'Structured', 'Open Layout', 'Compact Pro',
];

const ACCENTS = [
  '#15803D', '#22C55E', '#2F6F63', '#6354A1', '#A66A32', '#8C5A5A', '#1E3A5F', '#0F4C5C',
  '#4A2545', '#7A2E2E', '#2C3E50', '#1A5276', '#6B4226', '#3B3B58', '#5D4037', '#264653',
  '#8B4513', '#3E4C59', '#B45309', '#4B5563', '#0E7490', '#7C3AED', '#9F1239', '#134E4A',
];

function buildTemplates(): Template[] {
  const out: Template[] = [];
  let i = 0;
  for (const category of CATEGORIES) {
    for (let n = 0; n < 6; n++) {
      const name = NAME_POOL[i % NAME_POOL.length];
      const accent = ACCENTS[i % ACCENTS.length];
      out.push({ id: `${category}-${n}`, name: `${name}`, category, accent });
      i++;
    }
  }
  return out;
}

export const TEMPLATES: Template[] = buildTemplates();
