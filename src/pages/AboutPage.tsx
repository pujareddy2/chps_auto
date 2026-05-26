import { motion } from 'motion/react';
import { 
  Cpu, 
  Layers, 
  Workflow, 
  ShieldCheck, 
  CheckCircle,
  Eye, 
  Zap,
  TrendingUp,
  Award,
  Users2
} from 'lucide-react';
import { MissionCard, TeamMember } from '../types';

export default function AboutPage() {
  const missionCards: MissionCard[] = [
    {
      id: 'efficiency',
      title: 'Efficiency',
      description: 'Reducing manual tax and legal indexing hours. We deploy rapid web scraping threads to index legal filings inside milliseconds instead of days.',
      iconName: 'Zap',
      accentColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20'
    },
    {
      id: 'automation',
      title: 'Automation',
      description: 'Replacing manual data copy paste with auto-trigger jobs. Our pipeline system maps filing structures, formats communications, and alerts account clients.',
      iconName: 'Cpu',
      accentColor: 'text-primary-600 bg-primary-100/30'
    },
    {
      id: 'transparency',
      title: 'Transparency',
      description: 'Removing uncertainty from pending litigation proceedings. Dashboard views track active notice statuses, response logs, and compliance statuses.',
      iconName: 'Eye',
      accentColor: 'text-emerald-600 bg-emerald-100/30'
    }
  ];

  const teamMembers: TeamMember[] = [
    {
      id: 'director-1',
      name: 'Adv. Amit K. Sharma',
      role: 'CEO & Managing Corporate Litigation Partner',
      imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=500',
      bio: 'Amit has over 18 years of corporate tax law advisory experience representing Fortune 500 enterprises. He oversees legal framework structures for our processing logic.',
      specialty: 'Tax Laws & Litigation Strategy'
    },
    {
      id: 'director-2',
      name: 'Dr. Priya V. Nair',
      role: 'Head of Automation Infrastructure & NLP Scrapers',
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=500',
      bio: 'Priya holds a PhD in computer science. She designed our main OCR engines and background multi-threaded site scrapers tracking court updates.',
      specialty: 'Algorithmic Crawling & Data Parsing'
    },
    {
      id: 'director-3',
      name: 'Rohan Deshmukh, CFA',
      role: 'Director of Compliance & Enterprise Customer Relations',
      imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=500',
      bio: 'Rohan aligns platform configurations with corporate compliance frameworks, ensuring secure customer data storage and reliable automated alert lines.',
      specialty: 'Enterprise Risk Management'
    }
  ];

  const getIcon = (name: string) => {
    switch (name) {
      case 'Zap': return <Zap className="h-6 w-6" />;
      case 'Cpu': return <Cpu className="h-6 w-6" />;
      case 'Eye': return <Eye className="h-6 w-6" />;
      default: return <Cpu className="h-6 w-6" />;
    }
  };

  return (
    <div className="bg-[#fcfdf2] text-gray-800 font-sans">
      {/* 1. HERO SECTION */}
      <section className="relative pt-36 pb-24 overflow-hidden bg-[#070e1b] text-white text-center">
        {/* About Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1500"
            alt="Boardroom team discussions illustrating project collaboration"
            className="w-full h-full object-cover opacity-20 object-top"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-navy-900/90" />
        </div>

        {/* Space Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold font-mono tracking-widest text-primary-600 uppercase bg-primary-600/15 rounded-full px-4 py-1.5 border border-primary-500/20">
              WHO WE ARE
            </span>
          </motion.div>
          
          <motion.h1
            className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            About Audit Automation
          </motion.h1>

          <motion.p
            className="text-gray-300 font-sans text-sm sm:text-lg font-light leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Transforming professional workflow automation through centralized notice and proceeding management.
          </motion.p>
        </div>
      </section>

      {/* 2. ABOUT CONTENT SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:items-center">
          
          {/* Content Column */}
          <motion.div 
            className="space-y-6 text-left"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-2">
              <span className="text-xs font-bold font-mono tracking-widest text-primary-600 uppercase">
                System Capabilities Deep Dive
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 tracking-tight">
                Enterprise-Grade Notice Integrity
              </h2>
            </div>

            <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
              Audit Automation represents a giant leap in specialized tax administrative filing and litigation case workflows. Traditional firms handle incoming notices manually with high human error risk, resulting in missed appeals, costly fines, or procedural status failures.
            </p>

            <div className="space-y-4 pt-2">
              {/* Point 1: Workflow automation explanation */}
              <div className="flex items-start space-x-3.5">
                <CheckCircle className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display font-bold text-sm text-gray-900">Workflow Automation Integration</h4>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                    By combining scraping cron triggers with custom business rules, our system automatically routes pending items to responsible team partners and sets chronological alarms.
                  </p>
                </div>
              </div>

              {/* Point 2: Professional-client management */}
              <div className="flex items-start space-x-3.5">
                <CheckCircle className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display font-bold text-sm text-gray-900">Professional-Client Communications</h4>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                    Keep corporate clients aligned with immediate, branded summaries of active notice states, upcoming response dates, and statutory forms requiring prompt approval.
                  </p>
                </div>
              </div>

              {/* Point 3: Proceeding and notice tracking */}
              <div className="flex items-start space-x-3.5">
                <CheckCircle className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display font-bold text-sm text-gray-900">Proceedings & Automation Monitoring</h4>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                    A dashboard with centralized status maps displays pending court updates, tracking background tasks, worker loops, and notification delivery receipts from a single interface.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Visual Showcase Column */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative group rounded-2xl overflow-hidden border border-gray-100 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800"
                alt="Detailed system monitoring office"
                className="w-full h-auto object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 to-transparent" />
            </div>

            {/* Float Highlight Badge */}
            <div className="absolute -bottom-6 -right-5 bg-white p-5 rounded-2xl shadow-xl border border-gray-150 text-left max-w-xs hidden sm:block">
              <div className="flex items-center space-x-2.5">
                <div className="h-8 w-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Award className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h5 className="font-display font-bold text-xs text-gray-900">99.9% Tracking Accuracy</h5>
                  <p className="text-[10px] text-gray-400 mt-0.5">Scraped data accuracy validated across 50,000+ case records</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. MISSION SECTION */}
      <section className="py-24 bg-gray-50 border-t border-b border-gray-100 relative overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(2,86,204,0.01)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold font-mono tracking-widest text-primary-600 uppercase bg-primary-50 px-3 py-1.5 rounded-full border border-primary-100">
              OUR MISSION & PHILOSOPHY
            </span>
            <h2 className="font-display font-extrabold text-3xl text-gray-900 tracking-tight mt-4">
              Our Core Operational Directives
            </h2>
            <p className="text-gray-500 text-sm mt-3">
              We focus on building reliable, robust, and extremely fast system tools that bring corporate safety to legal notice pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {missionCards.map((card, idx) => (
              <motion.div
                key={card.id}
                className="bg-white rounded-2xl p-8 border border-gray-150 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left space-y-4"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${card.accentColor}`}>
                  {getIcon(card.iconName)}
                </div>
                
                <h3 className="font-display font-bold text-lg text-gray-900">{card.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TEAM SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold font-mono tracking-widest text-primary-600 uppercase bg-primary-50 px-3.5 py-1.5 rounded-full border border-primary-100">
            TEAM AND EXPERTISE
          </span>
          <h2 className="font-display font-extrabold text-3xl text-gray-900 tracking-tight mt-4">
            Meet Our Legal & Tech Directors
          </h2>
          <p className="text-gray-500 text-sm mt-3">
            A combined taskforce of seasoned tax litigators, systems scaling engineers, and operational risk compliance managers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, idx) => (
            <motion.div
              key={member.id}
              className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col group text-left"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              {/* Image Container with Hover zoom */}
              <div className="h-72 overflow-hidden relative bg-gray-100">
                <img
                  src={member.imageUrl}
                  alt={`${member.name} - ${member.role}`}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating specialty badge */}
                <div className="absolute bottom-4 left-4 bg-primary-700/95 backdrop-blur-xs text-white px-3.5 py-1.5 text-[10px] font-mono rounded font-semibold tracking-wider">
                  {member.specialty}
                </div>
              </div>

              {/* Text Area */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-lg text-gray-900 group-hover:text-primary-600 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-primary-600 mt-0.5">{member.role}</p>
                  <p className="text-gray-500 text-xs leading-relaxed font-sans pt-1">
                    {member.bio}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
