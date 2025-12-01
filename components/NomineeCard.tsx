
import React, { useRef, useState, MouseEvent } from 'react';
import { Nominee } from '../types';
import { Check, Flame } from 'lucide-react';

interface NomineeCardProps {
  nominee: Nominee;
  isSelected: boolean;
  onVote: () => void;
}

export const NomineeCard: React.FC<NomineeCardProps> = ({ nominee, isSelected, onVote }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate rotation (max 15 degrees)
    const rotateY = ((x - centerX) / centerX) * 15;
    const rotateX = ((centerY - y) / centerY) * 15;

    setRotation({ x: rotateX, y: rotateY });
    setGlow({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div 
      ref={cardRef}
      onClick={onVote}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale3d(1, 1, 1)`,
        transition: 'transform 0.1s ease-out'
      }}
      className={`
        relative group cursor-pointer h-full
        ${isSelected ? 'ring-2 ring-red-600' : 'hover:z-10'}
      `}
    >
      <div className="relative aspect-square overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl">
        <img 
          src={nominee.image} 
          alt={nominee.name} 
          className={`w-full h-full object-cover transition-all duration-500 ${isSelected ? 'grayscale-0' : 'grayscale group-hover:grayscale-0'}`}
        />
        
        {/* Holographic Shine Gradient */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-40 transition-opacity duration-300 mix-blend-overlay"
          style={{
            background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, rgba(255,255,255,0.8), transparent 60%)`
          }}
        />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
        
        {/* Selection Indicator */}
        <div className={`absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full border-2 transition-colors z-20 ${isSelected ? 'bg-red-600 border-red-600' : 'border-white/50 bg-black/30'}`}>
          {isSelected && <Check className="w-5 h-5 text-white" />}
        </div>

        {/* Info */}
        <div className="absolute bottom-0 left-0 w-full p-4 transform translate-z-10">
          <p className="text-xs font-bold text-red-500 tracking-widest uppercase mb-1 flex items-center gap-1 shadow-black drop-shadow-md">
             <Flame size={12} /> {nominee.role}
          </p>
          <h3 className="text-2xl font-anton uppercase text-white leading-none glitch-text drop-shadow-lg" data-text={nominee.name}>
            {nominee.name}
          </h3>
        </div>
      </div>
      
      {/* Glow effect on selection */}
      {isSelected && (
        <div className="absolute -inset-4 bg-red-600/30 blur-2xl -z-10 rounded-full opacity-60 animate-pulse" />
      )}
    </div>
  );
};
