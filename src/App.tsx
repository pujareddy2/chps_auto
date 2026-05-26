import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import PrivacyPage from './pages/PrivacyPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');

  const renderActivePage = () => {
    switch (activePage) {
      case 'home':
        return <LandingPage onNavigateToAbout={() => {
          setActivePage('about');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} />;
      case 'about':
        return <AboutPage />;
      case 'privacy':
        return <PrivacyPage />;
      default:
        return <LandingPage onNavigateToAbout={() => {
          setActivePage('about');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} />;
    }
  };

  return (
    <div id="app-root-container" className="min-h-screen bg-[#fcfdf2] text-gray-800 flex flex-col justify-between selection:bg-primary-600/20 selection:text-primary-800 font-sans">
      {/* Sticky, Glassmorphic Header */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {/* Main Interactive Screen with Page Transitions */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="w-full relative"
          >
            {renderActivePage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Universal Footer Component */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}
