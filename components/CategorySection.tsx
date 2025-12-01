import React from 'react';
import { Category, VoteFunction } from '../types';
import { NomineeCard } from './NomineeCard';

interface CategorySectionProps {
  category: Category;
  currentVote: string | undefined;
  onVote: VoteFunction;
}

export const CategorySection: React.FC<CategorySectionProps> = ({ category, currentVote, onVote }) => {
  return (
    <div className="py-20 border-b border-zinc-900 relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-5xl md:text-8xl font-anton uppercase text-white mb-2">
              {category.title}
            </h2>
            <p className="text-zinc-400 text-lg md:text-xl max-w-lg font-mono">
              // {category.description}
            </p>
          </div>
          <div className="hidden md:block">
            <div className="w-32 h-1 bg-red-600"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {category.nominees.map((nominee) => (
            <NomineeCard
              key={nominee.id}
              nominee={nominee}
              isSelected={currentVote === nominee.id}
              onVote={() => onVote(category.id, nominee.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
