import React from 'react';
import { X, Loader2, Share2 } from 'lucide-react';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  commentary: string;
  isLoading: boolean;
}

export const ResultModal: React.FC<ResultModalProps> = ({ isOpen, onClose, commentary, isLoading }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-zinc-950 border border-zinc-800 w-full max-w-lg p-8 md:p-12 overflow-hidden shadow-2xl shadow-red-900/20">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-yellow-500 to-red-600"></div>
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors"
        >
          <X />
        </button>

        <div className="text-center">
          <h3 className="text-3xl font-anton uppercase mb-6 text-white">
            ВЕРДИКТ <span className="text-red-600">СУДЬИ</span>
          </h3>

          <div className="min-h-[150px] flex items-center justify-center">
            {isLoading ? (
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="animate-spin text-red-600 w-8 h-8" />
                <p className="text-sm font-mono text-zinc-500 animate-pulse">ГЕНЕРИРУЕМ БАЗУ...</p>
              </div>
            ) : (
              <div className="prose prose-invert">
                <p className="text-xl font-medium leading-relaxed text-zinc-200">
                  "{commentary}"
                </p>
              </div>
            )}
          </div>

          {!isLoading && (
            <div className="mt-8 flex flex-col gap-3">
              <button className="w-full bg-red-600 text-white py-4 font-black uppercase tracking-widest hover:bg-red-700 transition-all active:scale-95 flex items-center justify-center gap-2">
                <Share2 size={18} />
                Поделиться в сторис
              </button>
              <button 
                onClick={onClose}
                className="w-full bg-transparent border border-zinc-700 text-zinc-400 py-3 font-bold uppercase tracking-widest hover:border-white hover:text-white transition-colors"
              >
                Закрыть
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
