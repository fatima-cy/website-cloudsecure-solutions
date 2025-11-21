import React from 'react';
import { Sun, Truck, Smartphone, Leaf, AlertTriangle, TrendingUp } from 'lucide-react';

export const EcoCold: React.FC = () => {
  return (
    <div className="bg-white w-full">
      {/* Hero */}
      <div className="relative bg-eco-900 py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1595246140625-573b715d11dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-eco-800/50 border border-eco-500/50 text-eco-300 text-xs font-medium mb-6 backdrop-blur-sm">
            <Leaf size={14} />
            <span>AgTech Strategic Initiative</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Preserving Harvests.<br/>
            <span className="text-eco-400">Feeding the Future.</span>
          </h1>
          <p className="text-xl text-eco-100 max-w-3xl mx-auto mb-8">
            EcoCold Chain Solutions tackles Nigeria’s N13.5 trillion post-harvest loss crisis through solar-powered, IoT-driven cold chain infrastructure.
          </p>
          <button className="bg-eco-500 hover:bg-eco-600 text-white px-8 py-4 rounded-lg font-bold shadow-lg shadow-eco-600/30 transition-transform hover:-translate-y-1">
            Partner With Us
          </button>
        </div>
      </div>

      {/* The Problem Stats */}
      <section className="py-20 bg-eco-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-eco-100">
              <div className="text-red-500 mb-4"><AlertTriangle size={32} /></div>
              <h3 className="text-4xl font-bold text-slate-900 mb-2">40%</h3>
              <p className="text-slate-600 font-medium">Of perishable food lost annually in Nigeria.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-eco-100">
              <div className="text-orange-500 mb-4"><TrendingUp size={32} /></div>
              <h3 className="text-4xl font-bold text-slate-900 mb-2">N13.5T</h3>
              <p className="text-slate-600 font-medium">Estimated annual financial loss due to waste.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-eco-100">
               <div className="text-green-500 mb-4"><Sun size={32} /></div>
              <h3 className="text-4xl font-bold text-slate-900 mb-2">Solution</h3>
              <p className="text-slate-600 font-medium">Affordable, solar-powered cold storage for smallholders.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Cold Chain-as-a-Service (CCaaS)</h2>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">An integrated ecosystem giving farmers access to enterprise-grade logistics without the capital cost.</p>
          </div>

          <div className="space-y-20">
            {/* Hubs */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <img src="https://images.unsplash.com/photo-1473174983506-8d0858579e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Solar Cold Room" className="rounded-2xl shadow-xl object-cover h-80 w-full" />
              </div>
              <div className="order-1 md:order-2">
                <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center text-green-600 mb-6"><Sun size={24} /></div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">SmartCold Hubs</h3>
                <p className="text-slate-600 leading-relaxed">
                  Modular, solar-powered cold rooms placed directly in farming clusters (like the Kaduna–Kano Tomato Corridor). Farmers pay-as-they-store, eliminating the need for personal generators or expensive warehouses.
                </p>
              </div>
            </div>

            {/* Logistics */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center text-blue-600 mb-6"><Truck size={24} /></div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">SmartCold Logistics</h3>
                <p className="text-slate-600 leading-relaxed">
                  A managed refrigerated transport network connecting the hubs to markets. We ensure the cold chain remains unbroken from farm to fork, maximizing income for farmers.
                </p>
              </div>
              <div>
                <img src="https://images.unsplash.com/photo-1605218427360-fa59b86cb535?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Refrigerated Truck" className="rounded-2xl shadow-xl object-cover h-80 w-full" />
              </div>
            </div>

            {/* Platform */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Mobile App" className="rounded-2xl shadow-xl object-cover h-80 w-full" />
              </div>
              <div className="order-1 md:order-2">
                <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center text-purple-600 mb-6"><Smartphone size={24} /></div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">EcoCold Platform</h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Mobile app for bookings, payments, and real-time IoT temperature monitoring.
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-lg text-sm font-semibold text-slate-700">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" className="w-5 h-5" alt="Azure" />
                  Powered by Azure IoT Hub ($5,000 Grant)
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};