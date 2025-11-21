import React from 'react';
import { Page } from '../types';
import { ArrowRight, ShieldCheck, Cloud, Server, Database, ChevronRight } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative bg-slate-900 py-32 overflow-hidden">
        {/* Abstract Background Pattern */}
        <div className="absolute inset-0 opacity-10">
             <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
               <path d="M0 0 L100 0 L100 100 L0 100 Z" fill="#0f172a" />
               <path d="M0 100 L50 0 L100 100 Z" fill="url(#grad1)" />
               <defs>
                 <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                   <stop offset="0%" style={{ stopColor: '#0ea5e9', stopOpacity: 1 }} />
                   <stop offset="100%" style={{ stopColor: '#0c4a6e', stopOpacity: 1 }} />
                 </linearGradient>
               </defs>
             </svg>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cloud-900/50 border border-cloud-700/50 text-cloud-300 text-xs font-medium mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span>Powered by Microsoft Azure</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
              Securing the Future.<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cloud-400 to-cyan-300">
                Empowering Growth.
              </span>
            </h1>
            <p className="text-xl text-slate-400 mb-10 leading-relaxed max-w-2xl">
              CloudSecure Solutions delivers enterprise-grade Cybersecurity-as-a-Service while driving transformative strategic initiatives in AgTech and Edutainment across Africa.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => onNavigate(Page.SERVICES)} className="bg-cloud-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-cloud-500 transition flex items-center gap-2 shadow-lg shadow-cloud-600/25">
                Explore Services <ArrowRight size={18} />
              </button>
              <button onClick={() => onNavigate(Page.ECO_COLD)} className="bg-slate-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-700 transition border border-slate-700">
                View Initiatives
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Teaser */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Enterprise Cybersecurity Suite</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Comprehensive protection delivered as a service. Scalable, reliable, and powered by the cloud.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: "Pentest-as-a-Service", desc: "Continuous vulnerability assessment and penetration testing to identify weak points before attackers do." },
              { icon: Server, title: "MDR-as-a-Service", desc: "Managed Detection and Response. Real-time threat monitoring and rapid incident response operations." },
              { icon: Database, title: "DR & Backup-as-a-Service", desc: "Resilient disaster recovery and secure backup solutions ensuring business continuity." }
            ].map((service, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer" onClick={() => onNavigate(Page.SERVICES)}>
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm text-cloud-600 group-hover:bg-cloud-600 group-hover:text-white transition-colors">
                  <service.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Initiatives Split */}
      <section className="grid md:grid-cols-2 min-h-[600px]">
        {/* EcoCold */}
        <div className="relative group overflow-hidden cursor-pointer" onClick={() => onNavigate(Page.ECO_COLD)}>
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110"></div>
           <div className="absolute inset-0 bg-eco-900/80 group-hover:bg-eco-900/70 transition-colors"></div>
           <div className="relative h-full flex flex-col justify-center p-12 md:p-16">
             <div className="flex items-center gap-2 text-eco-300 mb-4 font-semibold tracking-wide uppercase text-sm">
               <Cloud size={16} /> AgTech Innovation
             </div>
             <h3 className="text-4xl font-bold text-white mb-4">EcoCold Chain Solutions</h3>
             <p className="text-eco-100 text-lg mb-8 max-w-md">
               Preserving Harvests. Empowering Farmers. Feeding the Future.
               Reducing post-harvest losses with IoT-driven cold infrastructure.
             </p>
             <div className="flex items-center gap-2 text-white font-semibold group-hover:translate-x-2 transition-transform">
               Learn More <ArrowRight size={20} />
             </div>
           </div>
        </div>

        {/* CyberTales */}
        <div className="relative group overflow-hidden cursor-pointer" onClick={() => onNavigate(Page.CYBER_TALES)}>
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1626247236858-d7c255a015d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110"></div>
           <div className="absolute inset-0 bg-cyber-900/80 group-hover:bg-cyber-900/70 transition-colors"></div>
           <div className="relative h-full flex flex-col justify-center p-12 md:p-16">
             <div className="flex items-center gap-2 text-cyber-300 mb-4 font-semibold tracking-wide uppercase text-sm">
               <ShieldCheck size={16} /> Edutainment Brand
             </div>
             <h3 className="text-4xl font-bold text-white mb-4">CyberTales Africa</h3>
             <p className="text-cyber-100 text-lg mb-8 max-w-md">
               Edutainment for a Safer Digital Africa.
               Transforms complex cybersecurity concepts into simple, relatable storytelling.
             </p>
             <div className="flex items-center gap-2 text-white font-semibold group-hover:translate-x-2 transition-transform">
               Watch "Cyber Wahala" <ArrowRight size={20} />
             </div>
           </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Ready to secure your digital and physical assets?</h2>
          <p className="text-slate-600 mb-10 text-lg">Whether you need enterprise cloud security or sustainable cold chain solutions, CloudSecure is your partner.</p>
          <button onClick={() => onNavigate(Page.SERVICES)} className="bg-slate-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-800 transition shadow-xl shadow-slate-900/10">
            Contact Sales
          </button>
        </div>
      </section>
    </div>
  );
};