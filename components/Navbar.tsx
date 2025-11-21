import React, { useState } from 'react';
import { Menu, X, Leaf, Video } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const navItems = [
    { label: 'Home', value: Page.HOME },
    { label: 'CyberSecurity Services', value: Page.SERVICES },
    { label: 'EcoCold Chain', value: Page.ECO_COLD },
    { label: 'CyberTales Africa', value: Page.CYBER_TALES },
  ];

  const handleNav = (page: Page) => {
    onNavigate(page);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center cursor-pointer" onClick={() => handleNav(Page.HOME)}>
            {!imgError ? (
              <img 
                src="/logo.png" 
                alt="CloudSecure Solutions Ltd" 
                className="h-14 w-auto object-contain"
                onError={() => setImgError(true)}
              />
            ) : (
              <span className="flex items-center font-bold text-xl text-slate-900">
                CloudSecure Solutions
              </span>
            )}
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNav(item.value)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === item.value
                    ? 'text-cloud-600 bg-cloud-50'
                    : 'text-slate-600 hover:text-cloud-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button className="bg-cloud-900 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-cloud-800 transition shadow-lg shadow-cloud-900/20">
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNav(item.value)}
                className={`block w-full text-left px-3 py-4 rounded-md text-base font-medium ${
                  currentPage === item.value
                    ? 'text-cloud-600 bg-cloud-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};