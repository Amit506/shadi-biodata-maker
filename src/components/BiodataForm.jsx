import { useBiodata } from '../context/BiodataContext';
import { Plus, Trash2, CheckSquare, Square, ImageIcon } from 'lucide-react';

export default function BiodataForm() {
  const { 
    sections,
    headerConfig, updateHeader,
    updateFieldValue, updateFieldLabel,
    toggleFieldInclusion, toggleSectionInclusion,
    updateSectionTitle, addFieldToSection,
    removeField, addNewSection, removeSection
  } = useBiodata();

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => updateHeader('profilePhoto', reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#0f172a' }}>Enter Details</h2>
      <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Toggle the checkbox to hide or show any field in the PDF.</p>

      {/* Header Settings */}
      <div style={{ marginBottom: '2rem', backgroundColor: '#fff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#1e293b', marginBottom: '1rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>Header Identity</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', color: '#475569', marginBottom: '0.4rem' }}>Top Religious/Auspicious Phrase</label>
            <input 
              type="text" 
              value={headerConfig.religiousPhrase} 
              onChange={(e) => updateHeader('religiousPhrase', e.target.value)}
              placeholder="e.g. || Shree Ganeshay Namah || (Leave blank to remove)"
              style={{ width: '100%', padding: '0.6rem', border: '1px solid #cbd5e1', borderRadius: '4px', fontSize: '0.95rem', outline: 'none' }}
              onFocus={(e) => e.target.style.borderColor = 'var(--sys-primary)'}
              onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', color: '#475569', marginBottom: '0.4rem' }}>Main Document Title</label>
            <input 
              type="text" 
              value={headerConfig.title} 
              onChange={(e) => updateHeader('title', e.target.value)}
              placeholder="e.g. Biodata, Matrimonial Profile"
              style={{ width: '100%', padding: '0.6rem', border: '1px solid #cbd5e1', borderRadius: '4px', fontSize: '0.95rem', outline: 'none' }}
              onFocus={(e) => e.target.style.borderColor = 'var(--sys-primary)'}
              onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
            />
          </div>

          <div style={{ padding: '1rem', border: '1px dashed #cbd5e1', borderRadius: '8px', textAlign: 'center', backgroundColor: '#f8fafc' }}>
            {headerConfig.profilePhoto ? (
               <div style={{ position: 'relative', display: 'inline-block' }}>
                 <img src={headerConfig.profilePhoto} alt="Profile" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #e2e8f0' }} />
                 <button onClick={() => updateHeader('profilePhoto', null)} style={{ position: 'absolute', top: 0, right: 0, background: '#ef4444', color: 'white', border: 'none', borderRadius: '50%', width: '20px', height: '20px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>&times;</button>
               </div>
            ) : (
              <>
                <ImageIcon size={24} color="#64748b" style={{ margin: '0 auto 0.5rem auto' }} />
                <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '0.5rem' }}>Upload Profile Photo (Optional)</p>
                <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ fontSize: '0.8rem' }} />
              </>
            )}
          </div>
        </div>
      </div>

      {sections.map(section => (
        <div key={section.id} style={{ marginBottom: '2rem', backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', opacity: section.included ? 1 : 0.6, transition: 'all 0.2s' }}>
          
          {/* Section Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flex: 1 }}>
              <div onClick={() => toggleSectionInclusion(section.id)} style={{ cursor: 'pointer', color: section.included ? 'var(--sys-primary)' : '#94a3b8' }}>
                {section.included ? <CheckSquare size={20} /> : <Square size={20} />}
              </div>
              <input 
                type="text" 
                value={section.title} 
                onChange={(e) => updateSectionTitle(section.id, e.target.value)}
                style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#1e293b', border: 'none', background: 'transparent', borderBottom: '1px solid transparent', outline: 'none', width: '100%' }}
                onFocus={(e) => e.target.style.borderBottom = '1px solid #cbd5e1'}
                onBlur={(e) => e.target.style.borderBottom = '1px solid transparent'}
              />
            </div>
            {section.isCustom && (
              <button onClick={() => removeSection(section.id)} style={{ padding: '0.4rem', background: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                <Trash2 size={16} />
              </button>
            )}
          </div>

          {/* Fields */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {section.fields.map(field => (
              <div key={field.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: field.included ? 1 : 0.5, transition: 'all 0.2s' }}>
                <div onClick={() => toggleFieldInclusion(section.id, field.id)} style={{ cursor: 'pointer', color: field.included ? 'var(--sys-primary)' : '#94a3b8' }}>
                  {field.included ? <CheckSquare size={18} /> : <Square size={18} />}
                </div>
                
                <input 
                  type="text" 
                  value={field.label}
                  onChange={(e) => updateFieldLabel(section.id, field.id, e.target.value)}
                  style={{ width: '35%', padding: '0.5rem', border: '1px solid transparent', backgroundColor: 'transparent', fontSize: '0.9rem', fontWeight: '500', color: '#475569', outline: 'none' }}
                  onFocus={(e) => { e.target.style.border = '1px solid #cbd5e1'; e.target.style.backgroundColor = 'white'; }}
                  onBlur={(e) => { e.target.style.border = '1px solid transparent'; e.target.style.backgroundColor = 'transparent'; }}
                />
                
                <input 
                  type="text" 
                  placeholder={`Enter ${field.label}...`}
                  value={field.value} 
                  onChange={(e) => updateFieldValue(section.id, field.id, e.target.value)}
                  style={{ flex: 1, padding: '0.5rem', border: '1px solid #cbd5e1', borderRadius: '4px', fontSize: '0.95rem', outline: 'none' }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--sys-primary)'}
                  onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
                />

                {field.isCustom && (
                  <button onClick={() => removeField(section.id, field.id)} style={{ padding: '0.4rem', background: 'none', color: '#ef4444', border: 'none', cursor: 'pointer' }}>
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Add Field Button */}
          <button 
            onClick={() => addFieldToSection(section.id)}
            style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--sys-primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '500' }}
          >
            <Plus size={16} /> Add Custom Field
          </button>
        </div>
      ))}

      <button 
        onClick={addNewSection}
        style={{ width: '100%', padding: '1rem', border: '2px dashed #cbd5e1', borderRadius: '8px', background: '#f8fafc', color: '#475569', fontSize: '1rem', fontWeight: '500', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
        onMouseOver={(e) => { e.target.style.borderColor = 'var(--sys-primary)'; e.target.style.color = 'var(--sys-primary)'; }}
        onMouseOut={(e) => { e.target.style.borderColor = '#cbd5e1'; e.target.style.color = '#475569'; }}
      >
        <Plus size={20} /> Add New Sub-Section
      </button>

      <div style={{ height: '40px' }}></div>
    </div>
  );
}
