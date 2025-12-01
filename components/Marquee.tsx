import React from 'react';

interface MarqueeProps {
  text: string;
  direction?: 'left' | 'right';
  speed?: number;
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({ text, direction = 'left', speed = 20, className = '' }) => {
  return (
    <div className={`relative flex overflow-x-hidden ${className}`}>
      <div className={`animate-marquee whitespace-nowrap py-2 ${direction === 'right' ? 'animate-marquee-reverse' : ''}`}>
        <span className="mx-4 text-4xl font-black italic text-transparent stroke-text uppercase">{text}</span>
        <span className="mx-4 text-4xl font-black italic text-transparent stroke-text uppercase">{text}</span>
        <span className="mx-4 text-4xl font-black italic text-transparent stroke-text uppercase">{text}</span>
        <span className="mx-4 text-4xl font-black italic text-transparent stroke-text uppercase">{text}</span>
      </div>

      <div className={`absolute top-0 animate-marquee2 whitespace-nowrap py-2 ${direction === 'right' ? 'animate-marquee2-reverse' : ''}`}>
        <span className="mx-4 text-4xl font-black italic text-transparent stroke-text uppercase">{text}</span>
        <span className="mx-4 text-4xl font-black italic text-transparent stroke-text uppercase">{text}</span>
        <span className="mx-4 text-4xl font-black italic text-transparent stroke-text uppercase">{text}</span>
        <span className="mx-4 text-4xl font-black italic text-transparent stroke-text uppercase">{text}</span>
      </div>
      
      <style>{`
        .stroke-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.3);
        }
        .animate-marquee {
          animation: marquee ${speed}s linear infinite;
        }
        .animate-marquee2 {
          animation: marquee2 ${speed}s linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse ${speed}s linear infinite;
        }
        .animate-marquee2-reverse {
          animation: marquee2-reverse ${speed}s linear infinite;
        }

        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes marquee2 {
          0% { transform: translateX(100%); }
          100% { transform: translateX(0%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(0%); }
        }
        @keyframes marquee2-reverse {
          0% { transform: translateX(0%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};
