import { useState } from 'react';
import { BiodataProvider } from './context/BiodataContext';
import LandingPage from './pages/LandingPage';
import BuilderPage from './pages/BuilderPage';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing' | 'builder'

  return (
    <>
      {currentPage === 'landing' && <LandingPage onStart={() => setCurrentPage('builder')} />}
      {currentPage === 'builder' && <BuilderPage onBack={() => setCurrentPage('landing')} />}
    </>
  );
}

function App() {
  return (
    <BiodataProvider>
      <AppContent />
    </BiodataProvider>
  );
}

export default App;
