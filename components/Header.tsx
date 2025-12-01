import React from 'react';
import { Trophy } from 'lucide-react';

export const Header: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('hero')}>
          <Trophy className="text-red-600 w-6 h-6" />
          <span className="font-anton text-xl tracking-wider text-white">HYPE<span className="text-red-600">AWARDS</span></span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-widest text-zinc-400">
          <button onClick={() => scrollTo('nominations')} className="hover:text-white transition-colors">Номинации</button>
          <button onClick={() => scrollTo('merch')} className="hover:text-white transition-colors">Мерч</button>
          <button onClick={() => scrollTo('about')} className="hover:text-white transition-colors">О нас</button>
        </nav>
        <button className="bg-white text-black px-6 py-2 font-bold uppercase text-xs tracking-widest hover:bg-red-600 hover:text-white transition-colors">
          Войти
        </button>
      </div>
    </header>
  );
};