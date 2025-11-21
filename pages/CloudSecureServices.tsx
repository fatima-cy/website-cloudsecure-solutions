import React from 'react';
import { Shield, Lock, RefreshCcw, Server, CheckCircle2 } from 'lucide-react';

export const CloudSecureServices: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-slate-900 py-20 text-center px-4">
        <h1 className="text-4xl font-bold text-white mb-4">Cybersecurity-as-a-Service</h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Enterprise-grade protection powered by Microsoft Azure. Scalable, intelligent, and always-on.
        </p>
      </div>

      {/* Services List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
        
        {/* Service 1 */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-6">
              <Lock size={24} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Pentest-as-a-Service (PTaaS)</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Move beyond annual audits. Our PTaaS provides continuous vulnerability scanning and on-demand manual penetration testing. We integrate directly into your dev pipeline to find flaws before they reach production.
            </p>
            <ul className="space-y-3">
              {[
                "Continuous automated scanning",
                "On-demand manual testing by certified experts",
                "Real-time vulnerability dashboard",
                "Compliance reporting (ISO, PCI-DSS)"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 size={20} className="text-green-500 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-lg">
             <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Pentesting" className="rounded-xl shadow-md w-full h-64 object-cover mb-6" />
             <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Powered by</span>
                <div className="flex items-center gap-2 text-slate-700 font-bold">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" className="w-6 h-6" alt="Azure" />
                  Azure Security Center
                </div>
             </div>
          </div>
        </div>

        {/* Service 2 */}
        <div className="grid md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
          <div className="md:order-2">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
              <Shield size={24} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Managed Detection & Response (MDR)</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              24/7 threat hunting and incident response. We don't just alert you; we respond. Leveraging Azure Sentinel's AI-driven analytics, we detect sophisticated attacks and neutralize them immediately.
            </p>
            <ul className="space-y-3">
              {[
                "24/7 SOC monitoring",
                "AI-driven threat detection (Azure Sentinel)",
                "Rapid incident containment",
                "Threat hunting & forensics"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 size={20} className="text-green-500 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:order-1 bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-lg">
             <img src="https://images.unsplash.com/photo-1563206767-5b1d97289327?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="MDR" className="rounded-xl shadow-md w-full h-64 object-cover mb-6" />
             <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Powered by</span>
                <div className="flex items-center gap-2 text-slate-700 font-bold">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" className="w-6 h-6" alt="Azure" />
                  Microsoft Sentinel
                </div>
             </div>
          </div>
        </div>

        {/* Service 3 */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-12 h-12 bg-cyan-100 text-cyan-600 rounded-lg flex items-center justify-center mb-6">
              <RefreshCcw size={24} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Disaster Recovery & Backup (DRaaS)</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Ensure business continuity with immutable backups and rapid site recovery. In the event of ransomware or system failure, restore your operations in minutes, not days.
            </p>
            <ul className="space-y-3">
              {[
                "Immutable backups (Ransomware protection)",
                "One-click failover/failback",
                "Geo-redundant storage",
                "RPO/RTO guarantees"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 size={20} className="text-green-500 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-lg">
             <img src="https://images.unsplash.com/photo-1558494949-efc5e60c94ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Disaster Recovery" className="rounded-xl shadow-md w-full h-64 object-cover mb-6" />
             <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Powered by</span>
                <div className="flex items-center gap-2 text-slate-700 font-bold">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" className="w-6 h-6" alt="Azure" />
                  Azure Site Recovery
                </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};