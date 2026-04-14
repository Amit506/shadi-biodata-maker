import { useBiodata } from '../context/BiodataContext';
import { borderDesigns, godImages, backgroundImages, fontThemes } from '../data/assets';

export default function BiodataPreview() {
  const { 
    sections, 
    selectedTheme, selectedBorder, selectedGodImage, 
    selectedBackground, selectedFontTheme, 
    customGodImage, customBackground,
    headerConfig
  } = useBiodata();

  const borderObj = borderDesigns.find(b => b.id === selectedBorder) || borderDesigns[1];
  const godObj = godImages.find(g => g.id === selectedGodImage) || godImages[1];
  const bgObj = backgroundImages?.find(bg => bg.id === selectedBackground) || { url: 'none' };
  const fontObj = fontThemes?.find(f => f.id === selectedFontTheme) || fontThemes[1];

  const activeBg = customBackground || bgObj.url;

  // Extract Name Field specifically for the Header
  const personalSec = sections.find(s => s.id === 'personal');
  const nameField = personalSec?.fields.find(f => f.id === 'fullName');
  const showNameHeader = nameField?.included;

  return (
    <div 
      id="biodata-preview"
      className="biodata-template" 
      data-theme={selectedTheme}
      style={{
        '--t-heading-font': fontObj.heading,
        '--t-body-font': fontObj.body,
        '--t-accent-font': fontObj.accent,
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Rendering */}
      {bgObj && bgObj.type === 'full-bleed' && (
        <div style={{ 
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, 
          background: bgObj.css || `url(${activeBg})`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center', 
          opacity: bgObj.css ? 1 : 0.15 
        }} />
      )}

      {activeBg !== 'none' && bgObj.type !== 'full-bleed' && (
        <div style={{ 
          position: 'absolute', 
          inset: '10%', 
          backgroundImage: `url(${activeBg})`,
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.08, 
          zIndex: 0 
        }}></div>
      )}

      {/* Decorative Corner Borders */}
      {borderObj.type === 'corner-decal' && (
        <>
          <img src={borderObj.url} style={{ position: 'absolute', top: 0, left: 0, width: '250px', zIndex: 1, mixBlendMode: 'multiply' }} alt="corner top left" />
          <img src={borderObj.url} style={{ position: 'absolute', top: 0, right: 0, width: '250px', zIndex: 1, transform: 'scaleX(-1)', mixBlendMode: 'multiply' }} alt="corner top right" />
          <img src={borderObj.url} style={{ position: 'absolute', bottom: 0, left: 0, width: '250px', zIndex: 1, transform: 'scaleY(-1)', mixBlendMode: 'multiply' }} alt="corner bottom left" />
          <img src={borderObj.url} style={{ position: 'absolute', bottom: 0, right: 0, width: '250px', zIndex: 1, transform: 'scaleX(-1) scaleY(-1)', mixBlendMode: 'multiply' }} alt="corner bottom right" />
        </>
      )}

      {/* Main Content Container */}
      <div style={{ position: 'relative', zIndex: 2, border: borderObj.type === 'css' ? borderObj.css : 'none', outline: 'none', minHeight: '100%', margin: '0', boxSizing: 'border-box', padding: '3.5rem', display: 'flex', flexDirection: 'column' }}>
        
        {/* Header Section */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          
          {headerConfig.religiousPhrase && (
            <div style={{ fontFamily: 'var(--t-accent-font)', fontSize: '2rem', color: 'var(--t-primary)', fontWeight: 'normal', marginBottom: '0.8rem' }}>
              {headerConfig.religiousPhrase}
            </div>
          )}

          {(customGodImage || godObj.id !== 'none') && (
            <div style={{ marginBottom: '0.5rem', display: 'flex', justifyContent: 'center' }}>
              {customGodImage ? (
                <img src={customGodImage} alt="Custom Ornament" style={{ height: '55px', objectFit: 'contain' }} />
              ) : godObj.type === 'image' ? (
                <img src={godObj.src} alt={godObj.name} style={{ height: '55px', objectFit: 'contain', mixBlendMode: 'multiply' }} />
              ) : godObj.type === 'react-icon' ? (
                <godObj.icon style={{ fontSize: '3.5rem', color: 'var(--t-primary)' }} />
              ) : (
                <div style={{ fontSize: godObj.fontSize || '3.5rem', color: 'var(--t-primary)', lineHeight: 1 }}>{godObj.label}</div>
              )}
            </div>
          )}

          {headerConfig.title && (
            <h1 style={{ fontFamily: 'var(--t-heading-font)', fontSize: '1.1rem', color: 'var(--t-secondary)', margin: '0 0 0.5rem 0', textTransform: 'uppercase', letterSpacing: '4px' }}>
              {headerConfig.title}
            </h1>
          )}

          {headerConfig.profilePhoto && (
            <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
              <img src={headerConfig.profilePhoto} alt="Profile" style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', border: `3px solid var(--t-primary)`, padding: '4px' }} />
            </div>
          )}

          {showNameHeader && (
             <h2 style={{ fontFamily: 'var(--t-heading-font)', fontSize: '2rem', color: 'var(--t-primary)', margin: '0', textTransform: 'uppercase', letterSpacing: '2px' }}>
               {nameField.value || 'Full Name'}
             </h2>
          )}
        </div>

        {/* Dynamic Sections Content */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {sections.filter(s => s.included).map(section => {
            const visibleFields = section.fields.filter(f => f.included && !!f.value.trim() && f.id !== 'fullName');
            if (visibleFields.length === 0) return null;

            return (
              <div key={section.id}>
                {section.title && (
                  <h3 style={{ fontFamily: 'var(--t-heading-font)', fontSize: '1.4rem', color: 'var(--t-primary)', borderBottom: '1px solid var(--t-secondary)', paddingBottom: '0.3rem', marginBottom: '1rem', textTransform: 'capitalize' }}>
                    {section.title}
                  </h3>
                )}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {visibleFields.map(field => (
                    <div key={field.id} style={{ display: 'flex', marginBottom: '0.5rem', lineHeight: '1.4' }}>
                      <span style={{ width: '35%', fontWeight: '600', color: 'var(--t-secondary)', paddingRight: '1rem' }}>{field.label}</span>
                      <span style={{ width: '65%', color: 'var(--t-text)' }}>: {field.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
