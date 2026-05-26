import { useState, useEffect } from 'react';
import { Menu, X, Cpu, ShieldAlert, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from '../types';

interface NavbarProps {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
}

export default function Navbar({ activePage, setActivePage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle transparent background transitioning into deep navy on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (pageId: PageId, isContact = false) => {
    setActivePage(pageId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (isContact) {
      setTimeout(() => {
        const contactSection = document.getElementById('contact-section');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-900/95 backdrop-blur-md border-b border-white/10 shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="h-10 w-10 bg-gradient-to-tr from-primary-700 to-primary-600 rounded-lg flex items-center justify-center text-white shadow-md shadow-primary-700/20 group-hover:scale-105 transition-transform duration-300">
              <Cpu className="h-5 w-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white">
              Audit <span className="text-primary-600">Automation</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => handleNavClick('home')}
              className={`font-sans text-sm font-medium tracking-wide transition-colors duration-200 relative py-1 cursor-pointer ${
                activePage === 'home' 
                  ? 'text-white' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Home
              {activePage === 'home' && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`font-sans text-sm font-medium tracking-wide transition-colors duration-200 relative py-1 cursor-pointer ${
                activePage === 'about' 
                  ? 'text-white' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              About Us
              {activePage === 'about' && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
            </button>
            <button
              onClick={() => handleNavClick('privacy')}
              className={`font-sans text-sm font-medium tracking-wide transition-colors duration-200 relative py-1 cursor-pointer ${
                activePage === 'privacy' 
                  ? 'text-white' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Privacy & Policy
              {activePage === 'privacy' && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
            </button>
            <button
              onClick={() => handleNavClick('home', true)}
              className="font-sans text-sm font-medium tracking-wide text-gray-300 hover:text-white transition-colors duration-200 py-1 cursor-pointer"
            >
              Contact
            </button>
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={() => alert("Enterprise Client Login demonstration modal. Ready for auth integration.")}
              className="px-4 py-2 text-sm font-medium text-white hover:text-primary-100 transition-colors cursor-pointer"
            >
              Login
            </button>
            <button 
              onClick={() => handleNavClick('home', true)}
              className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2 rounded-md text-sm font-medium transition-all duration-300 shadow-md shadow-primary-600/15 hover:shadow-primary-600/35 hover:-translate-y-0.5 flex items-center space-x-1 cursor-pointer"
            >
              <span>Get Started</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Toggle Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-600"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Interactive Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden bg-navy-900 border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-3 shadow-inner">
              <button
                onClick={() => handleNavClick('home')}
                className={`w-full text-left px-3 py-2.5 rounded-md text-base font-medium flex items-center transition-colors cursor-pointer ${
                  activePage === 'home'
                    ? 'bg-primary-600/20 text-white font-semibold'
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => handleNavClick('about')}
                className={`w-full text-left px-3 py-2.5 rounded-md text-base font-medium flex items-center transition-colors cursor-pointer ${
                  activePage === 'about'
                    ? 'bg-primary-600/20 text-white font-semibold'
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                About Us
              </button>
              <button
                onClick={() => handleNavClick('privacy')}
                className={`w-full text-left px-3 py-2.5 rounded-md text-base font-medium flex items-center transition-colors cursor-pointer ${
                  activePage === 'privacy'
                    ? 'bg-primary-600/20 text-white font-semibold'
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                Privacy & Policy
              </button>
              <button
                onClick={() => handleNavClick('home', true)}
                className="w-full text-left px-3 py-2.5 rounded-md text-base font-medium flex items-center text-gray-300 hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
              >
                Contact
              </button>
              
              <div className="pt-4 border-t border-white/10 flex flex-col space-y-3 px-3">
                <button
                  onClick={() => alert("Enterprise Client Login demonstration modal. Ready for auth integration.")}
                  className="w-full text-center py-2.5 rounded-md text-base font-semibold text-white border border-white/20 hover:bg-white/5 cursor-pointer"
                >
                  Login
                </button>
                <button
                  onClick={() => handleNavClick('home', true)}
                  className="w-full text-center py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-md text-base font-semibold shadow-md cursor-pointer"
                >
                  Get Started
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
