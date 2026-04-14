import { useBiodata } from '../context/BiodataContext';
import { borderDesigns, godImages, backgroundImages } from '../data/assets';

const themes = [
  { id: 'royal-red', name: 'Royal Red', color: '#9b1c31' },
  { id: 'emerald', name: 'Emerald', color: '#1b4332' },
  { id: 'pastel-lotus', name: 'Pastel Lotus', color: '#d18a99' },
  { id: 'marigold', name: 'Marigold', color: '#f1c40f' },
  { id: 'midnight', name: 'Midnight', color: '#192a56' },
  { id: 'vintage', name: 'Vintage', color: '#8b4513' },
  { id: 'minimalist', name: 'Minimalist', color: '#2d3436' },
  { id: 'cream-maroon', name: 'Cream Maroon', color: '#800000' },
  { id: 'indigo', name: 'Indigo', color: '#3f51b5' },
  { id: 'purple', name: 'Royal Purple', color: '#4a148c' },
];

export default function ThemeSelector() {
  const { 
    selectedTheme, setSelectedTheme,
    selectedBorder, setSelectedBorder,
    selectedGodImage, setSelectedGodImage,
    selectedBackground, setSelectedBackground
  } = useBiodata();

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
      
      {/* Colors */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
        <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1px' }}>Color</span>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          {themes.map(theme => (
            <button
              key={theme.id}
              onClick={() => setSelectedTheme(theme.id)}
              title={theme.name}
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                backgroundColor: theme.color,
                border: selectedTheme === theme.id ? '2px solid var(--sys-primary)' : '2px solid transparent',
                cursor: 'pointer',
                outline: selectedTheme === theme.id ? '2px solid white' : 'none',
                outlineOffset: '-3px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            />
          ))}
        </div>
      </div>

      {/* Border Selection */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <select 
          value={selectedBorder} 
          onChange={(e) => setSelectedBorder(e.target.value)}
          style={{ padding: '0.4rem', border: '1px solid #e2e8f0', borderRadius: '4px', fontSize: '0.85rem', outline: 'none', color: '#475569' }}
        >
          {borderDesigns.map(b => (
            <option key={b.id} value={b.id}>Border: {b.name}</option>
          ))}
        </select>
      </div>

      {/* God Image Selection */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <select 
          value={selectedGodImage} 
          onChange={(e) => setSelectedGodImage(e.target.value)}
          style={{ padding: '0.4rem', border: '1px solid #e2e8f0', borderRadius: '4px', fontSize: '0.85rem', outline: 'none', color: '#475569' }}
        >
          {godImages.map(g => (
             <option key={g.id} value={g.id}>Icon: {g.name}</option>
          ))}
        </select>
      </div>

      {/* Background Selection */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <select 
          value={selectedBackground} 
          onChange={(e) => setSelectedBackground(e.target.value)}
          style={{ padding: '0.4rem', border: '1px solid #e2e8f0', borderRadius: '4px', fontSize: '0.85rem', outline: 'none', color: '#475569' }}
        >
          {backgroundImages.map(bg => (
             <option key={bg.id} value={bg.id}>BG: {bg.name}</option>
          ))}
        </select>
      </div>

    </div>
  );
}
