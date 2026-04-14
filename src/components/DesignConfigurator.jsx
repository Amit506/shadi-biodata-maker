import { useBiodata } from '../context/BiodataContext';
import { borderDesigns, godImages, backgroundImages, fontThemes } from '../data/assets';
import { Upload } from 'lucide-react';

const themes = [
  { id: 'royal-red', name: 'Royal Red', color: '#9b1c31' },
  { id: 'emerald', name: 'Emerald', color: '#1b4332' },
  { id: 'pastel-lotus', name: 'Pastel Lotus', color: '#d18a99' },
  { id: 'marigold', name: 'Marigold', color: '#f1c40f' },
  { id: 'midnight', name: 'Midnight Sapphire', color: '#192a56' },
  { id: 'vintage', name: 'Vintage Patrika', color: '#8b4513' },
  { id: 'minimalist', name: 'Minimalist Modern', color: '#2d3436' },
  { id: 'cream-maroon', name: 'Cream Maroon', color: '#800000' },
  { id: 'indigo', name: 'Indigo Elegance', color: '#3f51b5' },
  { id: 'purple', name: 'Royal Purple', color: '#4a148c' },
  { id: 'rose-gold', name: 'Rose Gold', color: '#b76e79' },
  { id: 'teal', name: 'Ocean Teal', color: '#008080' },
  { id: 'burgundy', name: 'Deep Burgundy', color: '#800020' },
  { id: 'saffron', name: 'Holy Saffron', color: '#ff9933' },
  { id: 'slate', name: 'Slate Grey', color: '#708090' }
];

export default function DesignConfigurator() {
  const { 
    selectedTheme, setSelectedTheme,
    selectedBorder, setSelectedBorder,
    selectedGodImage, setSelectedGodImage,
    selectedBackground, setSelectedBackground,
    selectedFontTheme, setSelectedFontTheme,
    customGodImage, setCustomGodImage,
    customBackground, setCustomBackground
  } = useBiodata();

  const handleFileUpload = (e, setter) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setter(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#0f172a' }}>Design Preferences</h2>
      <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '2rem' }}>Personalize the look of your biodata.</p>
      
      {/* 1. Theme Color (Circular Grid) */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#334155', marginBottom: '1rem' }}>1. Primary Theme Color</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem' }}>
          {themes.map(theme => (
            <div 
              key={theme.id}
               onClick={() => setSelectedTheme(theme.id)}
               style={{
                 display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', cursor: 'pointer',
                 opacity: selectedTheme === theme.id ? 1 : 0.6,
                 transform: selectedTheme === theme.id ? 'scale(1.05)' : 'scale(1)',
                 transition: 'all 0.2s'
               }}
            >
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: theme.color, boxShadow: selectedTheme === theme.id ? '0 0 0 3px white, 0 0 0 5px var(--sys-primary)' : '0 2px 5px rgba(0,0,0,0.1)' }}></div>
              <span style={{ fontSize: '0.65rem', fontWeight: '500', color: '#475569', textAlign: 'center' }}>{theme.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Typography Style (Dropdown) */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#334155', marginBottom: '1rem' }}>2. Typography Style</h3>
        <select 
          value={selectedFontTheme} 
          onChange={(e) => setSelectedFontTheme(e.target.value)}
          style={{ width: '100%', padding: '0.8rem', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '0.95rem', outline: 'none', backgroundColor: '#f8fafc', color: '#334155' }}
        >
          {fontThemes.map(font => (
            <option key={font.id} value={font.id}>{font.name}</option>
          ))}
        </select>
      </div>

      {/* 3. Header Iconography */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#334155', marginBottom: '1rem' }}>3. Header Iconography</h3>
        
        {/* Custom Upload Button */}
        <div style={{ marginBottom: '1rem', padding: '1rem', border: '1px dashed #cbd5e1', borderRadius: '8px', textAlign: 'center', backgroundColor: '#f8fafc' }}>
           <Upload size={20} color="#64748b" style={{ margin: '0 auto 0.5rem auto' }} />
           <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '0.5rem' }}>Upload Custom God / Ornament Image</p>
           <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, setCustomGodImage)} style={{ fontSize: '0.8rem' }} />
           {customGodImage && <button onClick={() => setCustomGodImage(null)} style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Remove Custom Upload</button>}
        </div>

        {!customGodImage && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {godImages.map(god => (
              <div 
                key={god.id}
                onClick={() => setSelectedGodImage(god.id)}
                style={{
                  border: selectedGodImage === god.id ? '2px solid var(--sys-primary)' : '2px solid #e2e8f0',
                  borderRadius: '8px', padding: '1rem 0.5rem', cursor: 'pointer',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  backgroundColor: selectedGodImage === god.id ? '#fff1f2' : 'white',
                  minHeight: '100px', transition: 'all 0.2s'
                }}
              >
                <div style={{ height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {god.type === 'image' ? (
                    <img src={god.src} alt={god.name} style={{ height: '40px', objectFit: 'contain', marginBottom: '0.5rem', mixBlendMode: 'multiply' }} />
                  ) : god.type === 'react-icon' ? (
                    <god.icon style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: selectedTheme.includes('red') ? '#9b1c31' : '#334155' }} />
                  ) : (
                    <span style={{ fontSize: god.id === 'none' ? '1.5rem' : '2.5rem', marginBottom: '0.5rem', color: selectedTheme.includes('red') ? '#9b1c31' : '#334155' }}>{god.id === 'none' ? '🚫' : god.label}</span>
                  )}
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: '500', color: '#475569', textAlign: 'center' }}>{god.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 4. Background Textures */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#334155', marginBottom: '1rem' }}>4. Background Textures</h3>
        
        {/* Custom Upload Button */}
        <div style={{ marginBottom: '1rem', padding: '1rem', border: '1px dashed #cbd5e1', borderRadius: '8px', textAlign: 'center', backgroundColor: '#f8fafc' }}>
           <input 
             type="file" 
             id="custom-bg-upload" 
             accept="image/*" 
             onChange={(e) => handleFileUpload(e, setCustomBackground)}
             style={{ display: 'none' }} 
           />
           <label htmlFor="custom-bg-upload" style={{ cursor: 'pointer', color: 'var(--sys-primary)', fontWeight: '500', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
             Upload Custom Background Image
           </label>
           {customBackground && <button onClick={() => setCustomBackground(null)} style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Remove Custom Upload</button>}
        </div>

        {!customBackground && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {backgroundImages.map((bg) => (
              <div 
                key={bg.id}
                onClick={() => setSelectedBackground(bg.id)}
                style={{ 
                  border: selectedBackground === bg.id ? '2px solid var(--sys-primary)' : '1px solid #cbd5e1',
                  borderRadius: '8px', cursor: 'pointer', overflow: 'hidden',
                  boxShadow: selectedBackground === bg.id ? '0 0 0 3px rgba(16, 185, 129, 0.2)' : 'none',
                  minHeight: '120px', transition: 'all 0.2s', display: 'flex', flexDirection: 'column'
                }}
              >
                <div style={{ 
                  flex: 1, 
                  backgroundColor: '#f8fafc',
                  background: bg.css ? bg.css : (bg.url !== 'none' ? `url(${bg.url})` : 'none'),
                  backgroundSize: bg.type === 'watermark' ? 'contain' : 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}>
                  {bg.url === 'none' && !bg.css && <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>None</div>}
                </div>
                <div style={{ padding: '0.5rem', fontSize: '0.75rem', fontWeight: '500', color: '#475569', textAlign: 'center', borderTop: '1px solid #e2e8f0' }}>
                  {bg.name}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 5. Frame Design */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#334155', marginBottom: '1rem' }}>5. Frame Design</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          {borderDesigns.map(b => (
            <div 
              key={b.id}
              onClick={() => setSelectedBorder(b.id)}
              style={{
                border: selectedBorder === b.id ? '2px solid var(--sys-primary)' : '2px solid #e2e8f0',
                borderRadius: '8px', padding: '1rem', cursor: 'pointer',
                backgroundColor: selectedBorder === b.id ? '#fff1f2' : 'white',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', transition: 'all 0.2s'
              }}
            >
              <div style={{ 
                width: '80%', height: '40px', 
                border: b.type === 'css' ? (b.css === 'none' ? '2px dashed #e2e8f0' : (b.css.includes('var(--') ? b.css.replace('var(--t-primary)', '#9b1c31').replace('var(--t-secondary)', '#d4af37') : b.css)) : 'none', 
                backgroundColor: '#f8fafc',
                backgroundImage: b.type === 'corner-decal' ? `url(${b.url})` : 'none',
                backgroundSize: 'contain',
                backgroundPosition: 'left top',
                backgroundRepeat: 'no-repeat',
                position: 'relative'
              }}>
                {b.type === 'corner-decal' && (
                   <img src={b.url} style={{ position: 'absolute', right: 0, bottom: 0, height: '100%', transform: 'scaleX(-1) scaleY(-1)' }} alt="corner" />
                )}
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: '500', color: '#475569', textAlign: 'center' }}>{b.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ height: '40px' }}></div>
    </div>
  );
}
