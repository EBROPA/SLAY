import React, { useState, useCallback } from 'react';
import { CATEGORIES } from './constants';
import { Votes } from './types';
import { Header } from './components/Header';
import { Marquee } from './components/Marquee';
import { CategorySection } from './components/CategorySection';
import { ResultModal } from './components/ResultModal';
import { ChainAnimation } from './components/ChainAnimation';
import { MerchSection } from './components/MerchSection';
import { AboutSection } from './components/AboutSection';
import { getAICommentary } from './services/geminiService';
import { ArrowDown, Instagram, Youtube, Send, Flame } from 'lucide-react';

const App: React.FC = () => {
  const [votes, setVotes] = useState<Votes>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [aiCommentary, setAiCommentary] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleVote = useCallback((categoryId: string, nomineeId: string) => {
    setVotes(prev => {
      // Toggle vote: if clicking same nominee, remove vote
      if (prev[categoryId] === nomineeId) {
        const newVotes = { ...prev };
        delete newVotes[categoryId];
        return newVotes;
      }
      return { ...prev, [categoryId]: nomineeId };
    });
  }, []);

  const handleSubmit = async () => {
    setIsModalOpen(true);
    setIsLoading(true);
    try {
      const commentary = await getAICommentary(votes, CATEGORIES);
      setAiCommentary(commentary);
    } catch (e) {
      setAiCommentary("Ошибка подключения к космосу. Хазбик сломал интернет.");
    } finally {
      setIsLoading(false);
    }
  };

  const totalVotes = Object.keys(votes).length;
  const progress = (totalVotes / CATEGORIES.length) * 100;

  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white pb-32 overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden perspective-1000">
        {/* Background Noise/Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none"></div>
        <div className="absolute inset-0 bg-radial-gradient from-red-900/10 via-transparent to-transparent pointer-events-none"></div>
        
        {/* ANIMATED CHAIN LAYER */}
        <ChainAnimation />

        <div className="relative z-10 text-center px-4 mix-blend-screen">
          <div className="mb-6 inline-flex items-center gap-2 border border-red-600/50 px-6 py-2 rounded-full bg-red-950/30 backdrop-blur-md">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span className="text-red-500 font-mono text-sm uppercase tracking-[0.2em] font-bold">Voting Live 2025</span>
          </div>
          
          <h1 className="text-7xl md:text-[10rem] font-anton leading-[0.85] uppercase tracking-tighter mb-8 transform hover:scale-105 transition-transform duration-500 cursor-default">
            HYPE<br/>
            <span className="relative inline-block">
               <span className="absolute -inset-1 blur-2xl bg-red-600/20"></span>
               <span className="relative text-transparent stroke-text text-outline" style={{ WebkitTextStroke: '2px white' }}>AWARDS</span>
            </span>
            <br/>
            <span className="text-red-600 glitch-text" data-text="2025">2025</span>
          </h1>

          <p className="text-xl md:text-2xl text-zinc-300 max-w-3xl mx-auto font-mono mb-12 leading-relaxed backdrop-blur-sm p-4 rounded-xl border border-white/5 bg-black/20">
            ТАМАЕВ • ХАЗБИК • ЛИТВИН • СУБО <br/>
            ГЛАВНОЕ СОБЫТИЕ ГОДА. ВЫБЕРИ КОРОЛЯ СУЕТЫ.
          </p>

          <button 
            onClick={() => document.getElementById('nominations')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-10 py-5 bg-white text-black font-black uppercase text-xl tracking-widest hover:bg-red-600 hover:text-white transition-all duration-300 overflow-hidden skew-x-[-10deg]"
          >
            <div className="skew-x-[10deg] flex items-center gap-3">
              ГОЛОСОВАТЬ <Flame className="w-6 h-6 animate-pulse" />
            </div>
            <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-[20deg] group-hover:animate-shine" />
          </button>
        </div>

        <div className="absolute bottom-0 w-full z-20">
           <Marquee text="TAMAEV VS HASBIK • LITVIN VS DAVYDYCH • SUBO PRANKS • HYPE AWARDS 2025 • " direction="left" speed={25} />
        </div>
      </section>

      {/* Nominations Section */}
      <div id="nominations" className="relative z-20 bg-black">
        {CATEGORIES.map((category) => (
          <CategorySection
            key={category.id}
            category={category}
            currentVote={votes[category.id]}
            onVote={handleVote}
          />
        ))}
      </div>

      <Marquee text="BUY MERCH • BECOME A LEGEND • DO NOT BE AIR • " direction="right" speed={30} className="bg-red-600 text-black py-4 border-y border-white" />

      {/* New Sections */}
      <MerchSection />
      <AboutSection />

      {/* Floating Action Bar / Footer CTA */}
      <div className={`fixed bottom-0 left-0 w-full bg-zinc-950/90 backdrop-blur-xl border-t border-red-900/30 p-4 md:p-6 z-40 transition-all duration-500 transform ${totalVotes > 0 ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-6 w-full md:w-auto">
            <div className="flex-1 md:flex-none">
              <div className="flex justify-between text-xs text-red-500 font-bold uppercase mb-2 tracking-widest">
                <span>Прогресс суеты</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-3 w-full md:w-64 bg-zinc-900 rounded-none border border-zinc-800 relative overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-red-600 transition-all duration-500 skew-x-[-20deg] origin-left" 
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className={`
              group relative overflow-hidden w-full md:w-auto px-10 py-4 font-black uppercase tracking-widest text-lg transition-all
              bg-red-600 text-white hover:bg-white hover:text-black hover:scale-105 active:scale-95
            `}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              ОТПРАВИТЬ ГОЛОСА <Send size={18} />
            </span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl md:text-8xl font-anton uppercase text-transparent stroke-text text-outline opacity-20 hover:opacity-100 transition-opacity duration-500 mb-8" style={{ WebkitTextStroke: '1px #333' }}>
            HYPE AWARDS 2025
          </h2>
          <div className="flex justify-center gap-6 mb-12">
            {[Instagram, Youtube, Send].map((Icon, i) => (
              <a key={i} href="#" className="w-16 h-16 bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-red-600 hover:border-red-600 hover:bg-black transition-all transform hover:-translate-y-2">
                <Icon size={24} />
              </a>
            ))}
          </div>
          <p className="text-zinc-500 text-sm font-mono uppercase tracking-widest">
            © 2025 TAMAEV X HASBIK PRODUCTION.<br/>
            СДЕЛАНО РАДИ ХАЙПА.
          </p>
        </div>
      </footer>

      <ResultModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        commentary={aiCommentary}
        isLoading={isLoading}
      />
      
      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        @keyframes shine {
          100% { left: 125%; }
        }
        .animate-shine {
          animation: shine 1s;
        }
      `}</style>
    </div>
  );
};

export default App;