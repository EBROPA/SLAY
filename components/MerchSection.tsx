import React from 'react';
import { ShoppingBag, XCircle } from 'lucide-react';

const PRODUCTS = [
  {
    id: 1,
    name: 'ФУТБОЛКА "ABSOLUTE"',
    price: '4 990 ₽',
    image: 'https://picsum.photos/400/500?random=100',
    tag: 'HIT',
    isSoldOut: false
  },
  {
    id: 2,
    name: 'ФИГУРКА ХАЗБИКА 1:1',
    price: '99 990 ₽',
    image: 'https://picsum.photos/400/500?random=101',
    tag: 'LIMITED',
    isSoldOut: true
  },
  {
    id: 3,
    name: 'LIT ENERGY (ПУСТАЯ)',
    price: '1 500 ₽',
    image: 'https://picsum.photos/400/500?random=102',
    tag: 'RARE',
    isSoldOut: false
  },
  {
    id: 4,
    name: 'ВОЗДУХ ПРЕМИУМ',
    price: '0.05 BTC',
    image: 'https://picsum.photos/400/500?random=103',
    tag: 'SCAM',
    isSoldOut: false
  }
];

export const MerchSection: React.FC = () => {
  return (
    <div id="merch" className="relative py-32 bg-zinc-950 border-t border-zinc-900 overflow-hidden">
      {/* Decorative bg text */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <span className="absolute top-20 -left-20 text-[20rem] font-black text-zinc-900/30 whitespace-nowrap rotate-12 select-none">
          BUY BUY BUY
        </span>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-6xl md:text-9xl font-anton uppercase text-white mb-4 text-center">
            HYPE<span className="text-red-600">MARKET</span>
          </h2>
          <p className="text-zinc-400 font-mono text-center max-w-xl border border-red-900/30 bg-black/50 p-4 rounded backdrop-blur-sm">
            ОФИЦИАЛЬНЫЙ ДРОП. КОЛИЧЕСТВО ОГРАНИЧЕНО. <br/>
            ДЕНЬГИ НЕ ВОЗВРАЩАЕМ, ЭТО БИЗНЕС.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group relative bg-black border border-zinc-800 hover:border-red-600 transition-colors duration-300">
              {/* Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${product.isSoldOut ? 'grayscale opacity-50' : ''}`}
                />
                
                {/* Tag */}
                <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 uppercase tracking-widest transform -skew-x-12">
                  {product.tag}
                </div>

                {/* Sold Out Overlay */}
                {product.isSoldOut && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-[2px]">
                    <div className="border-4 border-white text-white px-8 py-2 text-3xl font-black uppercase -rotate-12 tracking-widest">
                      SOLD OUT
                    </div>
                  </div>
                )}
                
                {/* Hover Buy Button (if not sold out) */}
                {!product.isSoldOut && (
                  <div className="absolute bottom-0 left-0 w-full p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button className="w-full bg-white text-black font-black uppercase py-3 hover:bg-red-600 hover:text-white transition-colors flex items-center justify-center gap-2">
                      КУПИТЬ <ShoppingBag size={18} />
                    </button>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-6 border-t border-zinc-800 group-hover:bg-zinc-900/50 transition-colors">
                <h3 className="text-xl font-bold font-anton uppercase tracking-wide mb-2 text-white group-hover:text-red-500 transition-colors">
                  {product.name}
                </h3>
                <div className="flex justify-between items-center font-mono text-zinc-400">
                  <span>PRICE:</span>
                  <span className={`text-lg font-bold ${product.isSoldOut ? 'line-through text-zinc-600' : 'text-white'}`}>
                    {product.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};