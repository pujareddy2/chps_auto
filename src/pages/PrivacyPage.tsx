import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  MessageSquare, 
  Lock, 
  Mail, 
  MapPin, 
  PhoneCall, 
  FileText, 
  Compass, 
  Eye, 
  ServerCrash,
  UserCheck 
} from 'lucide-react';

export default function PrivacyPage() {
  const sections = [
    {
      id: "user-information",
      title: "1. User Information Collected",
      icon: <UserCheck className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />,
      content: "We collect personal and professional identification parameters such as full names, corporate email addresses, statutory identifiers, phone contacts, and physical addresses during onboarding or system trial requests. This metrics processing is strictly used for authenticating system roles and authorizing dashboard sessions."
    },
    {
      id: "client-data",
      title: "2. Client Data & Document Protection",
      icon: <Lock className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />,
      content: "All uploaded legal briefs, filing documents, proceeding listings, and incoming notices metadata are subject to rigorous encryption loops (using AES-256 protocols) both in transit and at rest. Under no circumstances is client corporate data leased, shared, or indexed by external advertising aggregators."
    },
    {
      id: "automation-monitoring",
      title: "3. Automation Monitoring Metrics",
      icon: <Compass className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />,
      content: "To safeguard system performance and prevent pipeline degradation, our servers monitor background execution threads, IP handshake signals, crawler response rates, and browser agent variables. This diagnostic data helps us analyze failure exceptions and dispatch immediate developer alerts."
    },
    {
      id: "email",
      title: "4. Email Notifications & System Alerts",
      icon: <Mail className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />,
      content: "Registered clients receive automated email alerts whenever a new litigation notice, judicial update, or upcoming tax deadline is scrubbed by background workers. Users can customize notification frequencies and select alert categories directly from their master profile panels."
    },
    {
      id: "cookies",
      title: "5. Cookies & Tracking Technologies",
      icon: <Eye className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />,
      content: "We deploy secure session cookies and tracking tags to save UI settings, preserve device orientation presets, and log dashboard authentication states. You can control cookie preferences in your browser settings, though disabling them may degrade certain real-time crawler actions."
    },
    {
      id: "security",
      title: "6. Security Measures & Encryption",
      icon: <ShieldCheck className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />,
      content: "Audit Automation implements robust firewalls, isolated VPC network nodes, and continuous anti-intrusion scanning. Our development standards align strictly with ISO/IEC 27001 recommendations and SOC 2 Type II controls to ensure maximum network resource segregation."
    },
    {
      id: "third-party",
      title: "7. Third-Party Integrations",
      icon: <ServerCrash className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />,
      content: "The platform integrates with external government registries, taxation logs, and court index scrapers. We are not responsible for the privacy practices, certificate states, or data schemas maintained by these public resources. Users must review statutory regulatory charters independently."
    },
    {
      id: "storage",
      title: "8. Data Storage & Retention Duration",
      icon: <FileText className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />,
      content: "Archived files and automation communications are stored inside secure, regional server nodes within India. We retain active datasets as long as necessary to fulfill client contracts or comply with statutory limitations, after which files are safely hard-wiped."
    },
    {
      id: "terms",
      title: "9. General Terms of System Usage",
      icon: <Compass className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />,
      content: "Clients are sole custodians of their login parameters. Any authorized action triggered within your account dashboard remains your corporate responsibility. Misuse of crawl bots, reverse-engineering of scraper structures, or security probing constitutes terms of service violations."
    }
  ];

  return (
    <div className="bg-[#fcfdf2] text-gray-800 font-sans">
      {/* 1. HEADER SECTION */}
      <section className="relative pt-36 pb-20 bg-[#070e1b] text-white">
        {/* Decorative Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />
        <div className="absolute inset-0 bg-radial-gradient from-primary-700/10 via-transparent to-transparent opacity-50" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center space-x-1 bg-primary-600/20 text-primary-100 text-xs px-3.5 py-1.5 rounded-full border border-primary-500/25 uppercase font-mono tracking-wider">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>DATA INTEGRITY CHARTER</span>
            </span>
          </motion.div>
          
          <motion.h1 
            className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Privacy & Policy
          </motion.h1>
          
          <motion.p
            className="text-gray-300 text-xs sm:text-base font-light font-sans max-w-xl mx-auto"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Your privacy and information security are important to us. Under no circumstances is client corporate data leased or shared.
          </motion.p>
        </div>
      </section>

      {/* 2. GENERAL POLICY CONTENT */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {sections.map((section, idx) => (
            <motion.div
              key={section.id}
              className="bg-white rounded-xl border border-gray-150 p-6 sm:p-8 shadow-sm text-left hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.3) }}
            >
              <div className="flex items-start space-x-4">
                <div className="h-9 w-9 bg-primary-50 text-primary-600 rounded-lg flex items-center justify-center shrink-0 border border-primary-100">
                  {section.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-lg text-gray-900">
                    {section.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed font-sans">
                    {section.content}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. DEDICATED WHATSAPP SECTION */}
      <section className="py-20 bg-emerald-950 text-white relative border-t border-b border-white/5 overflow-hidden">
        {/* Pulse grid bg */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(16,185,129,0.06)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 sm:p-12 text-left space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <div className="h-10 w-10 bg-emerald-500 rounded-xl flex items-center justify-center text-emerald-950">
                <MessageSquare className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-semibold tracking-wider bg-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded border border-emerald-500/35 uppercase">
                  ACTIVE ALERT PROTOCOL
                </span>
                <h2 className="font-display font-bold text-2xl text-white tracking-tight mt-1">
                  WhatsApp Communication Policy
                </h2>
              </div>
            </div>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Audit Automation leverages rapid dispatch workers to stream notification feeds over secure WhatsApp Business APIs directly to target cell lines.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 text-sm font-sans">
              <div className="space-y-1">
                <h4 className="font-display font-semibold text-emerald-400">WhatsApp Alerts & Notifications</h4>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Real-time notification templates are sent when high-priority tax deadlines or new litigation filings are logged inside the central registry.
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="font-display font-semibold text-emerald-400">Support Communication Channels</h4>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Support text exchanges are logged inside audited administrative lines to verify response accuracy and maintain high communication quality controls.
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="font-display font-semibold text-emerald-400">User Consent & Opt-in Mandates</h4>
                <p className="text-gray-400 text-xs leading-relaxed">
                  We enforce explicit client opt-in during account configurations. At any time, corporate users can opt out instantly by standard stop commands via text settings.
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="font-display font-semibold text-emerald-400">Secure Communication Practices</h4>
                <p className="text-gray-400 text-xs leading-relaxed">
                  No passwords, sensitive private client parameters, or deep case files are broadcast. We only send encrypted status codes with secure redirect hyperlinks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FINAL CONTACT INFO SECTION */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center scroll-mt-14">
        <h2 className="font-display font-black text-2xl text-gray-900 tracking-tight">
          Privacy Queries & Data Auditing
        </h2>
        <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto">
          To request complete deletion of your corporate metadata or receive a log representing your stored history, kindly connect with our compliance office.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
          <div className="bg-white border border-gray-150 p-6 rounded-xl flex flex-col items-center text-center space-y-2.5">
            <div className="h-10 w-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 border border-primary-100">
              <Mail className="h-5 w-5" />
            </div>
            <h4 className="font-display font-bold text-sm text-gray-900">Email Address</h4>
            <a href="mailto:support@auditposts.com" className="text-xs text-primary-600 hover:underline font-medium">
              support@auditposts.com
            </a>
          </div>

          <div className="bg-white border border-gray-150 p-6 rounded-xl flex flex-col items-center text-center space-y-2.5">
            <div className="h-10 w-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 border border-emerald-100">
              <PhoneCall className="h-5 w-5" />
            </div>
            <h4 className="font-display font-bold text-sm text-gray-900">WhatsApp Compliance</h4>
            <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="text-xs text-emerald-600 hover:underline font-semibold font-mono">
              +91 9876543210
            </a>
          </div>

          <div className="bg-white border border-gray-150 p-6 rounded-xl flex flex-col items-center text-center space-y-2.5">
            <div className="h-10 w-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 border border-primary-100">
              <MapPin className="h-5 w-5" />
            </div>
            <h4 className="font-display font-bold text-sm text-gray-900">Office Location</h4>
            <p className="text-xs text-gray-600 leading-relaxed font-sans max-w-[180px]">
              Financial District, Hyderabad, Telangana, India
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
