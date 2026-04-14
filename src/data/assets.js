import { GiElephantHead, GiTrident, GiFlute, GiMaceHead, GiLotusFlower, GiSun, GiMoon } from 'react-icons/gi';
import { TbOm } from 'react-icons/tb';

export const borderDesigns = [
  { id: 'border-none', name: 'No Border', css: 'none', type: 'css' },
  { id: 'border-solid-thin', name: 'Thin Line', css: '1px solid var(--t-primary)', type: 'css' },
  { id: 'border-solid-regular', name: 'Classic Solid', css: '3px solid var(--t-primary)', type: 'css' },
  { id: 'border-solid-heavy', name: 'Heavy Frame', css: '8px solid var(--t-primary)', type: 'css' },
  { id: 'border-double', name: 'Elegant Double', css: '6px double var(--t-primary)', type: 'css' },
  { id: 'border-thick-double', name: 'Heavy Double', css: '12px double var(--t-primary)', type: 'css' },
  { id: 'border-dashed', name: 'Modern Dashed', css: '3px dashed var(--t-primary)', type: 'css' },
  { id: 'border-dotted', name: 'Classic Dotted', css: '4px dotted var(--t-primary)', type: 'css' },
  { id: 'border-groove', name: 'Engraved Groove', css: '8px groove var(--t-primary)', type: 'css' },
  { id: 'border-ridge', name: 'Raised Ridge', css: '8px ridge var(--t-primary)', type: 'css' }
];

export const godImages = [
  { id: 'none', name: 'None', type: 'none' },
  { id: 'ganesha-icon', name: 'Lord Ganesha', type: 'react-icon', icon: GiElephantHead },
  { id: 'shiva-icon', name: 'Lord Shiva', type: 'react-icon', icon: GiTrident },
  { id: 'krishna-icon', name: 'Lord Krishna', type: 'react-icon', icon: GiFlute },
  { id: 'hanuman-icon', name: 'Lord Hanuman', type: 'react-icon', icon: GiMaceHead },
  { id: 'om-icon', name: 'Supreme Om', type: 'react-icon', icon: TbOm },
  { id: 'surya-icon', name: 'Lord Surya', type: 'react-icon', icon: GiSun },
  { id: 'chandra-icon', name: 'Lord Chandra', type: 'react-icon', icon: GiMoon },
  { id: 'lotus-icon', name: 'Holy Lotus', type: 'react-icon', icon: GiLotusFlower },
  { id: 'swastika-text', name: 'Swastika', type: 'text', label: '卐' },
  { id: 'om-text', name: 'Classic Om', type: 'text', label: 'ॐ' }
];

export const backgroundImages = [
  { id: 'bg-none', name: 'Clean White', css: '#ffffff', type: 'full-bleed' },
  { id: 'bg-cream', name: 'Warm Cream', css: '#fffdd0', type: 'full-bleed' },
  { id: 'bg-ivory', name: 'Rich Ivory', css: '#fffff0', type: 'full-bleed' },
  { id: 'bg-sand', name: 'Vintage Sand', css: '#f5f5dc', type: 'full-bleed' },
  { id: 'bg-rose', name: 'Soft Rose', css: 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%)', type: 'full-bleed' },
  { id: 'bg-mint', name: 'Mint Paper', css: 'linear-gradient(to right bottom, #f0fdf4, #dcfce7)', type: 'full-bleed' },
  { id: 'bg-lavender', name: 'Lavender Mist', css: 'linear-gradient(to right, #faf5ff, #f3e8ff)', type: 'full-bleed' },
  { id: 'bg-champagne', name: 'Champagne Silk', css: 'linear-gradient(120deg, #fffbeb 0%, #fef3c7 100%)', type: 'full-bleed' },
  { id: 'bg-alice', name: 'Cool Ice Frost', css: 'linear-gradient(to top right, #f0fdf4, #e0f2fe)', type: 'full-bleed' },
  { id: 'bg-silver', name: 'Silver Canvas', css: 'linear-gradient(to top, #f8fafc, #f1f5f9)', type: 'full-bleed' }
];

export const fontThemes = [
  { id: 'font-royal', name: 'Royal Traditional', heading: "'Playfair Display', serif", body: "'Playfair Display', serif", accent: "'Great Vibes', cursive" },
  { id: 'font-elegant', name: 'Elegant Contemporary', heading: "'Playfair Display', serif", body: "'Inter', sans-serif", accent: "'Great Vibes', cursive" },
  { id: 'font-modern', name: 'Modern Sans', heading: "'Outfit', sans-serif", body: "'Inter', sans-serif", accent: "'Outfit', sans-serif" },
  { id: 'font-minimal', name: 'Clean Minimalist', heading: "'Inter', sans-serif", body: "'Inter', sans-serif", accent: "'Inter', sans-serif" },
  { id: 'font-luxury', name: 'Classic Luxury', heading: "'Cinzel', serif", body: "'Inter', sans-serif", accent: "'Cinzel', serif" },
  { id: 'font-romantic', name: 'Romantic Flow', heading: "'Playfair Display', serif", body: "'Lora', serif", accent: "'Dancing Script', cursive" },
  { id: 'font-heritage', name: 'Indian Heritage', heading: "'Merriweather', serif", body: "'Merriweather', serif", accent: "'Playfair Display', serif" }
];
