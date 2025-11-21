import React from 'react';
import { Mail, MapPin, Phone, Linkedin, Twitter, Facebook } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="mb-6">
              <div className="bg-white p-3 rounded-xl inline-block">
                <img 
                  src="/logo.png" 
                  alt="CloudSecure Solutions Ltd" 
                  className="h-10 w-auto object-contain" 
                />
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Delivering enterprise-grade cybersecurity solutions powered by Microsoft Azure. Protecting your digital assets while empowering sustainable futures.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-white transition"><Twitter size={20} /></a>
              <a href="#" className="hover:text-white transition"><Facebook size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Solutions</h3>
            <ul className="space-y-3">
              <li><button onClick={() => onNavigate(Page.SERVICES)} className="hover:text-cloud-400 transition text-sm">Cybersecurity-as-a-Service</button></li>
              <li><button onClick={() => onNavigate(Page.SERVICES)} className="hover:text-cloud-400 transition text-sm">Pentest-as-a-Service</button></li>
              <li><button onClick={() => onNavigate(Page.SERVICES)} className="hover:text-cloud-400 transition text-sm">MDR (Managed Detection)</button></li>
              <li><button onClick={() => onNavigate(Page.SERVICES)} className="hover:text-cloud-400 transition text-sm">Disaster Recovery</button></li>
            </ul>
          </div>

          {/* Initiatives */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Strategic Initiatives</h3>
            <ul className="space-y-3">
              <li><button onClick={() => onNavigate(Page.ECO_COLD)} className="hover:text-eco-400 transition text-sm flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-eco-500"></span>EcoCold Chain</button></li>
              <li><button onClick={() => onNavigate(Page.CYBER_TALES)} className="hover:text-cyber-400 transition text-sm flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-cyber-500"></span>CyberTales Africa</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 text-cloud-500" />
                <span className="text-sm">Lagos, Nigeria<br />West Africa</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-cloud-500" />
                <span className="text-sm">info@cloudsecure.africa</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-cloud-500" />
                <span className="text-sm">+234 800 SECURE</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} CloudSecure Solutions Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-slate-500 hover:text-white">Privacy Policy</a>
            <a href="#" className="text-xs text-slate-500 hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};