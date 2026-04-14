import { HeartHandshake, Sparkles, BookHeart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage({ onStart }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--sys-bg)' }}>
      <header style={{ padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--sys-surface)', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--sys-primary)', fontWeight: 'bold', fontSize: '1.5rem', fontFamily: 'var(--sys-font-display)' }}>
          <HeartHandshake size={28} />
          Shadi Biodata Maker
        </div>
      </header>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center' }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: '800px' }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: 'rgba(225, 29, 72, 0.1)', color: 'var(--sys-primary)', borderRadius: '999px', fontSize: '0.9rem', fontWeight: '500', marginBottom: '1.5rem' }}>
            <Sparkles size={16} /> 10+ Premium Indian Wedding Themes
          </div>
          
          <h1 style={{ fontSize: '3.5rem', lineHeight: '1.2', marginBottom: '1.5rem', color: '#0f172a' }}>
            Create Your Perfect <br/> <span style={{ color: 'var(--sys-primary)' }}>Marriage Biodata</span>
          </h1>
          
          <p style={{ fontSize: '1.2rem', color: '#64748b', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
            Choose from stunning, culturally-rich templates. Fill in your details and instantly download a high-quality PDF to share with prospective matches.
          </p>

          <button className="btn" onClick={onStart} style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
            <BookHeart size={20} />
            Create Biodata Now
          </button>
        </motion.div>

        {/* Feature Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', width: '100%', maxWidth: '1000px', marginTop: '4rem' }}>
           {[
             { title: '10+ Stunning Designs', desc: 'Themes spanning traditional Royal Red to Modern Minimalist.' },
             { title: 'Instant Live Preview', desc: 'See your biodata update in real-time as you type.' },
             { title: 'High-Res PDF export', desc: 'Download a perfect A4 sized PDF in one click.' }
           ].map((feature, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, delay: 0.2 + (i * 0.1) }}
               className="glass-panel"
               style={{ padding: '2rem', textAlign: 'left' }}
             >
               <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#1e293b' }}>{feature.title}</h3>
               <p style={{ color: '#64748b', fontSize: '0.95rem' }}>{feature.desc}</p>
             </motion.div>
           ))}
        </div>
      </main>
    </div>
  );
}
