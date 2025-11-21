import React from 'react';
import { Play, Youtube, ShieldAlert, Users, Heart } from 'lucide-react';

export const CyberTales: React.FC = () => {
  return (
    <div className="bg-white w-full">
      {/* Vibrant Hero */}
      <div className="relative bg-cyber-900 py-24 md:py-32 overflow-hidden text-center">
        {/* Fun background elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-10 right-10 w-32 h-32 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-32 h-32 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="text-cyber-300 font-bold tracking-wider uppercase text-sm mb-4 block">Strategic Initiative: Edutainment</span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">
            CyberTales <span className="text-yellow-400">Africa</span>
          </h1>
          <p className="text-xl md:text-2xl text-cyber-100 mb-10 font-light">
            Making digital safety easy to understand, fun to learn, and impossible to forget.
          </p>
          <div className="flex justify-center gap-4">
             <button className="bg-yellow-400 text-cyber-900 px-8 py-3 rounded-full font-bold hover:bg-yellow-300 transition flex items-center gap-2">
               <Play size={20} fill="currentColor" /> Watch Cyber Wahala
             </button>
          </div>
        </div>
      </div>

      {/* Concept Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Why Edutainment?</h2>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
              Most Africans learn digital safety <i>after</i> they've been scammed. We flip the script by teaching them before it happens—through stories they actually enjoy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="bg-slate-100 rounded-3xl p-8 rotate-2 hover:rotate-0 transition-transform duration-500 border-4 border-white shadow-xl">
              {/* Placeholder for Animation Character */}
              <div className="aspect-video bg-cyber-200 rounded-xl flex items-center justify-center mb-6 overflow-hidden relative">
                 <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-orange-400 opacity-80"></div>
                 <Play size={64} className="text-white relative z-10 opacity-80" />
                 <span className="absolute bottom-4 left-4 text-white font-bold text-lg z-10">Cyber Wahala Episode 1</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">Signature Series: Cyber Wahala</h3>
              <p className="text-slate-600">
                Where everyday life meets cybersecurity drama. Follow relatable African characters through funny, dramatic, and surprising online scenarios.
              </p>
            </div>

            <div className="space-y-8">
               <div className="flex gap-4">
                 <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                   <Users size={24} />
                 </div>
                 <div>
                   <h4 className="text-xl font-bold text-slate-900">Relatable Characters</h4>
                   <p className="text-slate-600">Stories inspired by real people, real threats, and real mistakes.</p>
                 </div>
               </div>
               <div className="flex gap-4">
                 <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                   <ShieldAlert size={24} />
                 </div>
                 <div>
                   <h4 className="text-xl font-bold text-slate-900">Real Cyber Expertise</h4>
                   <p className="text-slate-600">Backed by CloudSecure's technical depth, simplified for everyone.</p>
                 </div>
               </div>
               <div className="flex gap-4">
                 <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 flex-shrink-0">
                   <Heart size={24} />
                 </div>
                 <div>
                   <h4 className="text-xl font-bold text-slate-900">Community Driven</h4>
                   <p className="text-slate-600">Building a culture of digital safety across the continent.</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-cyber-50 py-20">
         <div className="max-w-4xl mx-auto text-center px-4">
           <Youtube size={48} className="mx-auto text-red-600 mb-6" />
           <h2 className="text-3xl font-bold text-slate-900 mb-6">Join the Movement</h2>
           <p className="text-slate-600 mb-8">Subscribe to our channel and never miss an episode of Cyber Wahala.</p>
           <button className="bg-red-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition">
             Subscribe on YouTube
           </button>
         </div>
      </section>
    </div>
  );
};