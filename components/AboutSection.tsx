import React from 'react';
import { Target, Shield, Zap } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <div id="about" className="py-32 bg-black border-t border-zinc-900 relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div>
            <div className="inline-block border border-red-600 px-4 py-1 mb-6">
              <span className="text-red-600 font-mono text-xs uppercase tracking-[0.3em]">Manifesto 2025</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-anton uppercase leading-none mb-8">
              МЫ НЕ ПРОДАЕМ <br/>
              <span className="text-transparent stroke-text" style={{ WebkitTextStroke: '1px white' }}>ВОЗДУХ</span>
            </h2>
            
            <div className="prose prose-invert prose-lg text-zinc-400 mb-10 font-mono">
              <p>
                HYPE AWARDS — это единственная независимая премия в мире российского интернет-шоу-бизнеса, которую нельзя купить (хотя Тамаев предлагал).
              </p>
              <p>
                Мы создали эту платформу, чтобы раз и навсегда выяснить, кто реальный гангстер, а кто просто раздувает щеки. Здесь решают не накрутки и боты, а народная любовь и ненависть.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { icon: Target, title: "ЧЕСТНОСТЬ", desc: "Никаких накруток" },
                { icon: Shield, title: "НЕПОДКУПНОСТЬ", desc: "Дорого" },
                { icon: Zap, title: "СКОРОСТЬ", desc: "Быстрее всех" },
              ].map((item, i) => (
                <div key={i} className="border border-zinc-800 p-6 hover:border-red-600 transition-colors group">
                  <item.icon className="w-8 h-8 text-zinc-600 mb-4 group-hover:text-red-600 transition-colors" />
                  <h4 className="font-bold uppercase mb-2">{item.title}</h4>
                  <p className="text-xs text-zinc-500 font-mono">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Content */}
          <div className="relative">
            <div className="absolute inset-0 bg-red-600 blur-[100px] opacity-20"></div>
            <div className="relative border border-zinc-800 bg-zinc-900/50 p-8 backdrop-blur-sm transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="absolute -top-4 -left-4 w-20 h-20 border-t-4 border-l-4 border-red-600"></div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 border-b-4 border-r-4 border-red-600"></div>
              
              <h3 className="text-4xl font-anton uppercase mb-6 text-center">МИССИЯ</h3>
              <ul className="space-y-4 font-mono text-sm uppercase">
                <li className="flex items-center gap-4 p-4 bg-black/50 border border-zinc-800">
                  <span className="text-red-600 font-black">01.</span>
                  ОПРЕДЕЛИТЬ КОРОЛЯ ХАЙПА
                </li>
                <li className="flex items-center gap-4 p-4 bg-black/50 border border-zinc-800">
                  <span className="text-red-600 font-black">02.</span>
                  НАКАЗАТЬ ПРОДАВЦОВ ВОЗДУХА
                </li>
                <li className="flex items-center gap-4 p-4 bg-black/50 border border-zinc-800">
                  <span className="text-red-600 font-black">03.</span>
                  РАЗДАТЬ СТИЛЬ
                </li>
              </ul>
              
              <div className="mt-8 pt-8 border-t border-zinc-800 flex justify-between items-end">
                <div>
                  <p className="text-xs text-zinc-500">FOUNDER</p>
                  <p className="font-bold">ANONYMOUS</p>
                </div>
                <div className="text-4xl font-black text-zinc-800 select-none">2025</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};