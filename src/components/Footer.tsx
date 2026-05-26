import { Cpu, Linkedin, Twitter, Facebook, Mail, ArrowUpCircle, Phone, MapPin, ShieldCheck, HelpCircle } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  setActivePage: (page: PageId) => void;
}

export default function Footer({ setActivePage }: FooterProps) {
  const handleNavClick = (pageId: PageId, isContact = false) => {
    setActivePage(pageId);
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0b1222] text-gray-400 font-sans relative border-t border-white/10 overflow-hidden">
      {/* Absolute top grid line accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-700 via-primary-600 to-primary-800" />

      {/* Grid Pattern BG */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-6">
            <div 
              onClick={() => handleNavClick('home')}
              className="flex items-center space-x-2 cursor-pointer group"
            >
              <div className="h-9 w-9 bg-primary-600 rounded-lg flex items-center justify-center text-white shadow-md shadow-primary-600/20 group-hover:scale-105 transition-transform duration-300">
                <Cpu className="h-4.5 w-4.5" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-white group-hover:text-primary-100 transition-colors">
                Audit <span className="text-primary-600">Automation</span>
              </span>
            </div>
            
            <p className="text-sm leading-relaxed text-gray-400">
              Transforming professional workflows, client notice management, high-volume proceedings tracking, and real-time operations processing.
            </p>

            <div className="flex items-center space-x-3.5">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="h-9 w-9 bg-white/5 hover:bg-primary-600 hover:text-white rounded-lg flex items-center justify-center text-gray-300 transition-all duration-300 cursor-pointer"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer"
                className="h-9 w-9 bg-white/5 hover:bg-primary-600 hover:text-white rounded-lg flex items-center justify-center text-gray-300 transition-all duration-300 cursor-pointer"
                aria-label="Twitter Header"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="h-9 w-9 bg-white/5 hover:bg-primary-600 hover:text-white rounded-lg flex items-center justify-center text-gray-300 transition-all duration-300 cursor-pointer"
                aria-label="Facebook Profile"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a 
                href="mailto:support@auditposts.com" 
                className="h-9 w-9 bg-white/5 hover:bg-primary-600 hover:text-white rounded-lg flex items-center justify-center text-gray-300 transition-all duration-300 cursor-pointer"
                aria-label="Email support contact"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-sm tracking-widest text-white uppercase mb-6 relative">
              Quick Navigation
              <span className="absolute -bottom-1.5 left-0 w-8 h-0.5 bg-primary-600" />
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <button
                  onClick={() => handleNavClick('home')}
                  className="hover:text-white transition-colors flex items-center space-x-1 cursor-pointer"
                >
                  <span>Home Landing Page</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="hover:text-white transition-colors flex items-center space-x-1 cursor-pointer"
                >
                  <span>About & Team Background</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('privacy')}
                  className="hover:text-white transition-colors flex items-center space-x-1 cursor-pointer"
                >
                  <span>Privacy & Consent Policies</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('home', true)}
                  className="hover:text-white transition-colors flex items-center space-x-1 cursor-pointer"
                >
                  <span>Contact Representative</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Services / Capabilities */}
          <div>
            <h3 className="font-display font-semibold text-sm tracking-widest text-white uppercase mb-6 relative">
              Core Capabilities
              <span className="absolute -bottom-1.5 left-0 w-8 h-0.5 bg-primary-600" />
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-center space-x-2">
                <div className="h-1.5 w-1.5 bg-primary-600 rounded-full" />
                <span>Client Relations Automation</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="h-1.5 w-1.5 bg-primary-600 rounded-full" />
                <span>Tax & Notice Filing Control</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="h-1.5 w-1.5 bg-primary-600 rounded-full" />
                <span>Live Proceeding Registers</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="h-1.5 w-1.5 bg-primary-600 rounded-full" />
                <span>Worker Processing Systems</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Key Contacts & Info */}
          <div className="space-y-5">
            <h3 className="font-display font-semibold text-sm tracking-widest text-white uppercase mb-6 relative">
              Office Contacts
              <span className="absolute -bottom-1.5 left-0 w-8 h-0.5 bg-primary-600" />
            </h3>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-primary-600 shrink-0 mt-0.5" />
                <span>Financial District, Hyderabad, Telangana, India</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary-600 shrink-0" />
                <span>+91 9876543210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary-600 shrink-0" />
                <span>support@auditposts.com</span>
              </div>
            </div>
            
            <div className="pt-2">
              <span className="inline-flex items-center space-x-1.5 bg-primary-600/10 text-primary-100/90 text-xs px-3 py-1.5 rounded-full border border-primary-600/20 font-mono">
                <ShieldCheck className="h-3.5 w-3.5 text-primary-600" />
                <span>ISO 27001 Certified Secure</span>
              </span>
            </div>
          </div>
        </div>

        {/* Divider & Bottom Panel */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-xs text-gray-500">
              © 2026 Audit Automation. All Rights Reserved. Fully compliant with modern professional notice frameworks and statutory disclosure policies.
            </p>
          </div>
          
          <button
            onClick={scrollToTop}
            className="group flex items-center space-x-1.5 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Scroll to top of target"
          >
            <span>Scroll to Top</span>
            <ArrowUpCircle className="h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
