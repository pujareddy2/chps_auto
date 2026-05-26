import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  FileCheck, 
  Workflow, 
  ChevronRight, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  CheckCircle,
  ExternalLink,
  Zap,
  PhoneCall
} from 'lucide-react';
import ContactForm from '../components/ContactForm';
import DBMonitorConsole from '../components/DBMonitorConsole';

// Animated Counter Component for statistics
function StatCounter({ targetValue, isDecimal = false }: { targetValue: number; isDecimal?: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500; // 1.5 seconds
    const end = targetValue;
    if (start === end) return;

    const increment = end / (duration / 16); // ~60fps
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [targetValue]);

  return (
    <span>
      {count.toLocaleString()}
      {isDecimal ? '' : '+'}
    </span>
  );
}

interface LandingPageProps {
  onNavigateToAbout: () => void;
}

export default function LandingPage({ onNavigateToAbout }: LandingPageProps) {
  // Functions to handle smooth scrolling to specific elements
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#fcfdf2] text-gray-800 font-sans">
      {/* 1. HERO BANNER SECTION */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#070e1b] text-white">
        {/* Hero Background Image with transparency layer */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1500"
            alt="Corporate office workspace representing Audit system deployment"
            className="w-full h-full object-cover opacity-25 object-center"
            referrerPolicy="no-referrer"
          />
          {/* Elegant radial spotlight for high contrast heading */}
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-transparent md:block hidden" />
          <div className="absolute inset-0 bg-navy-900/95 md:hidden block" />
        </div>

        {/* Space Grid Overlay for Tech-vibe */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Heading and Description */}
            <motion.div 
              className="lg:col-span-7 space-y-6 text-left"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 bg-primary-600/10 border border-primary-500/20 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-primary-100/90 font-mono">
                <Zap className="h-3.5 w-3.5 text-primary-600" />
                <span>CENTRALIZED WORKFLOW AUTOMATION</span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none text-white">
                Smart Client & <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-100 to-primary-600">
                  Notice Automation
                </span>{' '}
                Platform
              </h1>

              <p className="text-base sm:text-lg text-gray-300 font-sans font-light leading-relaxed max-w-2xl">
                Managing professional workflows, client notices, proceedings, and automation tracking through a centralized intelligent platform. Streamline tracking processes, reduce non-compliance risks, and scale operation cycles.
              </p>

              <div className="flex items-center space-x-2 bg-white/5 border border-white/10 rounded-lg p-3 max-w-md">
                <div className="h-5 w-5 bg-primary-600/20 text-primary-600 rounded flex items-center justify-center font-bold text-xs">✓</div>
                <span className="text-sm font-semibold text-gray-300 font-mono">Secure. Organized. Automated.</span>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => scrollToSection('services-section')}
                  className="bg-primary-600 hover:bg-primary-700 text-white font-medium px-7 py-3.5 rounded-lg transition-all duration-300 text-sm shadow-lg shadow-primary-600/25 hover:shadow-primary-600/40 transform hover:-translate-y-0.5 flex items-center space-x-2 cursor-pointer"
                >
                  <span>Explore Services</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => scrollToSection('contact-section')}
                  className="bg-white/5 hover:bg-white/10 text-white border border-white/20 hover:border-white/30 font-medium px-7 py-3.5 rounded-lg transition-all duration-300 text-sm cursor-pointer hover:-translate-y-0.5"
                >
                  Contact Us
                </button>
              </div>
            </motion.div>

            {/* Right Column: Dashboard Mockup / Workflow visual image */}
            <motion.div 
              className="lg:col-span-5 relative"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative group">
                {/* Visual Glass Accent */}
                <div className="absolute -inset-1.5 bg-gradient-to-r from-primary-700 to-primary-600 rounded-2xl blur opacity-30 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
                
                {/* Main Image */}
                <div className="relative bg-navy-900 rounded-2xl border border-white/10 shadow-2xl.overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=1000"
                    alt="Audit Automation interface displaying notice dashboards and corporate work charts"
                    className="w-full h-auto rounded-2xl object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floating Metric Card Overlay */}
                  <motion.div 
                    className="absolute -bottom-6 -left-6 bg-[#0b1222] border border-white/10 p-4.5 rounded-xl shadow-2xl text-left hidden sm:block max-w-[240px]"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                  >
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase font-semibold">AUTOMATION WORKER status</span>
                    </div>
                    <p className="text-xl font-display font-extrabold text-white">99.98% uptime</p>
                    <p className="text-xs text-gray-500 mt-1">Real-time proceeding scraper modules actively executing</p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. STATS CARDS SECTION */}
      <section className="relative -mt-12 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Total Clients */}
          <motion.div
            className="bg-white border border-gray-100 rounded-xl p-6 sm:p-8 flex items-center space-x-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 group text-left"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="h-14 w-14 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
              <Users className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest font-mono">Total Clients</p>
              <h3 className="text-3xl font-display font-extrabold text-gray-900 mt-1">
                <StatCounter targetValue={1250} />
              </h3>
              <p className="text-xs text-gray-500 mt-1">Corporate & legal enterprises trust our platform</p>
            </div>
          </motion.div>

          {/* Card 2: Active Notices */}
          <motion.div
            className="bg-white border border-gray-100 rounded-xl p-6 sm:p-8 flex items-center space-x-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 group text-left"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="h-14 w-14 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
              <FileCheck className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest font-mono">Active Notices</p>
              <h3 className="text-3xl font-display font-extrabold text-gray-900 mt-1">
                <StatCounter targetValue={8420} />
              </h3>
              <p className="text-xs text-gray-500 mt-1">Filing dates tracked and scrubbed today</p>
            </div>
          </motion.div>

          {/* Card 3: Proceedings Managed */}
          <motion.div
            className="bg-white border border-gray-100 rounded-xl p-6 sm:p-8 flex items-center space-x-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 group text-left"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="h-14 w-14 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
              <Workflow className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest font-mono">Proceedings Managed</p>
              <h3 className="text-3xl font-display font-extrabold text-gray-900 mt-1">
                <StatCounter targetValue={3100} />
              </h3>
              <p className="text-xs text-gray-500 mt-1">Active workflow loops running in background</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section id="services-section" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold font-mono tracking-widest text-primary-600 uppercase bg-primary-50 px-3.5 py-1.5 rounded-full border border-primary-100 uppercase">
            Platform Services
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 mt-4 tracking-tight">
            Centralized Automation Capabilities
          </h2>
          <p className="text-gray-500 mt-4 leading-relaxed font-sans text-sm sm:text-base">
            Audit Automation acts as a digital bridge handling communication logs, legal deadlines, notice statuses, and custom client portfolios efficiently inside a unified corporate environment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card 1: Client Management */}
          <motion.div 
            className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1 group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="h-52 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800"
                alt="Corporate consulting session highlighting client onboarding"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-navy-900/80 backdrop-blur-sm text-white px-3 py-1 text-xs font-mono font-semibold rounded-md border border-white/10">
                RELATIONSHIPS
              </div>
            </div>
            
            <div className="p-6 flex-grow flex flex-col justify-between text-left">
              <div className="space-y-3">
                <h3 className="font-display font-bold text-lg text-gray-900 group-hover:text-primary-600 transition-colors">
                  Client Management
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Efficiently organize and manage professional-client relationships with centralized automation tracking. Enable tailored notification channels, custom metadata profiles, and history logs.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                <button 
                  onClick={() => alert("Client Management capabilities include live customer boards, bulk data imports, automated email alerts, and compliance dashboard metrics.")}
                  className="font-sans text-xs font-bold text-primary-600 group-hover:text-primary-800 transition-colors cursor-pointer flex items-center space-x-1"
                >
                  <span>Learn System Scope</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Notice & Proceeding Tracking */}
          <motion.div 
            className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1 group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="h-52 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=800"
                alt="Document verification and legal notice workflows"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-navy-900/80 backdrop-blur-sm text-white px-3 py-1 text-xs font-mono font-semibold rounded-md border border-white/10">
                MONITORING
              </div>
            </div>
            
            <div className="p-6 flex-grow flex flex-col justify-between text-left">
              <div className="space-y-3">
                <h3 className="font-display font-bold text-lg text-gray-900 group-hover:text-primary-600 transition-colors">
                  Notice & Proceeding Tracking
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Monitor notices, deadlines, proceedings, and legal workflows with real-time visibility. Auto-scraping index crawlers parse government archives, tax registers, and legal indexes.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                <button 
                  onClick={() => alert("Notice & Proceeding Tracking displays active litigation notices, filing deadline timetables, historical court case state, and automatic filing triggers.")}
                  className="font-sans text-xs font-bold text-primary-600 group-hover:text-primary-800 transition-colors cursor-pointer flex items-center space-x-1"
                >
                  <span>Learn System Scope</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Automation Monitoring */}
          <motion.div 
            className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1 group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="h-52 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800"
                alt="Industrial control charts displaying digital automation systems statistics"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-navy-900/80 backdrop-blur-sm text-white px-3 py-1 text-xs font-mono font-semibold rounded-md border border-white/10">
                ACTIVE PIPELINES
              </div>
            </div>
            
            <div className="p-6 flex-grow flex flex-col justify-between text-left">
              <div className="space-y-3">
                <h3 className="font-display font-bold text-lg text-gray-900 group-hover:text-primary-600 transition-colors">
                  Automation Monitoring
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Track automation statuses, worker processing, response workflows, and operational activities seamlessly. Receive immediate escalation alerts on processing bottlenecks.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                <button 
                  onClick={() => alert("Automation monitoring provides API performance tracking, scheduled worker triggers, failure exception notifications, and WhatsApp integration dashboards.")}
                  className="font-sans text-xs font-bold text-primary-600 group-hover:text-primary-800 transition-colors cursor-pointer flex items-center space-x-1"
                >
                  <span>Learn System Scope</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Corporate Info Banner / Micro CTA */}
      <section className="bg-navy-900 text-white py-14 border-t border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(2,86,204,0.15)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left relative z-10">
          <div className="sm:flex sm:items-center sm:justify-between gap-8">
            <div className="space-y-2">
              <h2 className="font-display font-bold text-2xl tracking-tight">
                Ready to optimize statutory notice risk mitigation?
              </h2>
              <p className="text-sm text-gray-300 max-w-2xl font-sans font-light">
                Discover how Audit Automation manages complex legal files, active filing proceedings, and email/WhatsApp alert dispatch routines dynamically.
              </p>
            </div>
            <button
              onClick={onNavigateToAbout}
              className="mt-6 sm:mt-0 bg-white text-navy-900 hover:bg-gray-100 font-sans font-semibold text-sm px-6 py-3 rounded-lg transition-all duration-300 cursor-pointer shrink-0"
            >
              Learn About Our Firm
            </button>
          </div>
        </div>
      </section>

      {/* DATABASE INTEGRATION CONSOLE */}
      <section className="py-20 bg-gray-50/50 border-b border-gray-150 scroll-mt-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-bold font-mono tracking-widest text-[#0256cc] uppercase bg-primary-50 px-3.5 py-1.5 rounded-full border border-primary-100">
              Full-Stack Platform Logs
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-gray-900 mt-4 tracking-tight">
              MySQL Relational Workspace
            </h2>
            <p className="text-gray-500 mt-3 text-sm leading-relaxed">
              Audit Automation connects directly to database assets. Add, query, and test notice scrapers, target folders, and clients records below.
            </p>
          </div>
          <DBMonitorConsole />
        </div>
      </section>

      {/* 4. CONTACT SECTION */}
      <section id="contact-section" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-start">
          {/* Left Side: Contact Information */}
          <motion.div 
            className="lg:col-span-5 space-y-8 text-left"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <span className="text-xs font-bold font-mono tracking-widest text-primary-600 uppercase bg-primary-50 px-3.5 py-1.5 rounded-full border border-primary-100">
                Contact Information
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 mt-4 tracking-tight">
                Let&apos;s Discuss Workflow Automation
              </h2>
              <p className="text-gray-500 mt-4 text-sm sm:text-base leading-relaxed">
                Connect with our system architecture team to receive a tailored assessment of your corporate notices liabilities, compliance risks, and API integrations.
              </p>
            </div>

            <div className="space-y-6">
              {/* Contact Block: Email */}
              <div className="flex items-start space-x-4">
                <div className="h-11 w-11 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center border border-primary-100 shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-gray-900">Email Address</h4>
                  <a href="mailto:support@auditposts.com" className="text-sm text-primary-600 hover:underline">
                    support@auditposts.com
                  </a>
                  <p className="text-[11px] text-gray-400 font-mono mt-0.5">Encrypted inquiries monitored 24/7</p>
                </div>
              </div>

              {/* Contact Block: Phone */}
              <div className="flex items-start space-x-4">
                <div className="h-11 w-11 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center border border-primary-100 shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-gray-900">Phone Hotline</h4>
                  <a href="tel:+919876543210" className="text-sm text-gray-600 hover:text-gray-950 transition-colors">
                    +91 9876543210
                  </a>
                  <p className="text-[11px] text-gray-400 font-mono mt-0.5">Mon - Fri, 9:00 AM - 6:00 PM IST</p>
                </div>
              </div>

              {/* Contact Block: WhatsApp Support */}
              <div className="flex items-start space-x-4">
                <div className="h-11 w-11 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
                  <PhoneCall className="h-5 w-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-gray-900">WhatsApp Support Alert</h4>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="text-sm text-emerald-600 hover:underline font-semibold flex items-center">
                    <span>+91 9876543210</span>
                  </a>
                  <p className="text-[11px] text-gray-400 font-mono mt-0.5">Auto-incident dispatch triggers integrated</p>
                </div>
              </div>

              {/* Contact Block: Office Address */}
              <div className="flex items-start space-x-4">
                <div className="h-11 w-11 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center border border-primary-100 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-gray-900">Headquarters</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Financial District, Gachibowli, Hyderabad, Telangana, 500032, India
                  </p>
                </div>
              </div>

              {/* Contact Block: Working Hours */}
              <div className="flex items-start space-x-4">
                <div className="h-11 w-11 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center border border-primary-100 shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-gray-900">Operating Hours</h4>
                  <p className="text-sm text-gray-600">
                    Monday – Friday: 09:00 AM – 06:00 PM (IST)
                  </p>
                  <p className="text-[11px] text-gray-400">Weekends: Standby on-call engineers available</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Contact Form Wrapper */}
          <motion.div 
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
