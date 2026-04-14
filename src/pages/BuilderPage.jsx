import { useState } from 'react';
import { ArrowLeft, Download, FileText, Palette } from 'lucide-react';
import BiodataForm from '../components/BiodataForm';
import BiodataPreview from '../components/BiodataPreview';
import DesignConfigurator from '../components/DesignConfigurator';
import html2pdf from 'html2pdf.js';
import { useBiodata } from '../context/BiodataContext';

export default function BuilderPage({ onBack }) {
  const { sections } = useBiodata();
  const [activeTab, setActiveTab] = useState('content');

  const getFullName = () => {
    const personalSec = sections?.find(s => s.id === 'personal');
    const nameField = personalSec?.fields?.find(f => f.id === 'fullName');
    return nameField?.value || 'Shadi';
  };

  const handleDownload = () => {
    const element = document.getElementById('biodata-preview');
    const opt = {
      margin: 0,
      filename: `${getFullName()}_Biodata.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: 'var(--sys-bg)' }}>
      {/* Top Navbar */}
      <header style={{ padding: '1rem 2rem', backgroundColor: 'var(--sys-surface)', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#64748b', fontWeight: '500' }}>
          <ArrowLeft size={18} /> Back
        </button>
        <div style={{ fontWeight: '600', color: '#0f172a' }}>Biodata Builder</div>
        <button className="btn" onClick={handleDownload}>
          <Download size={18} /> Download PDF
        </button>
      </header>

      {/* Main Layout: Split Screen */}
      <main style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        
        {/* Left Side: Controls (Tabs + Content) */}
        <div style={{ flex: '0 0 500px', backgroundColor: 'var(--sys-surface)', borderRight: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
          
          {/* Tab Switcher */}
          <div style={{ display: 'flex', borderBottom: '1px solid #e2e8f0', padding: '1rem 2rem 0 2rem', gap: '2rem' }}>
            <button 
              onClick={() => setActiveTab('content')}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem', pb: '1rem', cursor: 'pointer',
                background: 'none', border: 'none', borderBottom: activeTab === 'content' ? '3px solid var(--sys-primary)' : '3px solid transparent',
                paddingBottom: '1rem', fontWeight: activeTab === 'content' ? '600' : '500',
                color: activeTab === 'content' ? 'var(--sys-primary)' : '#64748b', transition: 'all 0.2s', fontSize: '1rem'
              }}
            >
              <FileText size={18} /> Enter Details
            </button>
            <button 
              onClick={() => setActiveTab('design')}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem', pb: '1rem', cursor: 'pointer',
                background: 'none', border: 'none', borderBottom: activeTab === 'design' ? '3px solid var(--sys-primary)' : '3px solid transparent',
                paddingBottom: '1rem', fontWeight: activeTab === 'design' ? '600' : '500',
                color: activeTab === 'design' ? 'var(--sys-primary)' : '#64748b', transition: 'all 0.2s', fontSize: '1rem'
              }}
            >
              <Palette size={18} /> Design Theme
            </button>
          </div>

          {/* Scrollable Panel Area */}
          <div style={{ overflowY: 'auto', padding: '2rem', flex: 1 }}>
            {activeTab === 'content' ? <BiodataForm /> : <DesignConfigurator />}
          </div>

        </div>
        
        {/* Right Side: Preview */}
        <div style={{ flex: 1, backgroundColor: '#f1f5f9', overflowY: 'auto', padding: '2rem', display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
          <BiodataPreview />
        </div>
      </main>
    </div>
  );
}
