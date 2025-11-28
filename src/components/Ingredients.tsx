import React from 'react';
import { CONTENT } from '../constants';

const Ingredients: React.FC = () => {
  return (
    <div className="mt-6">
      <p className="text-lg text-gray-700 mb-8 italic">{CONTENT.ingredients.intro}</p>
      <div className="space-y-4">
        {CONTENT.ingredients.list.map((item, index) => (
          <div key={index} className="flex flex-col md:flex-row gap-4 p-4 rounded-lg bg-green-50 border border-green-100">
            <div className="md:w-1/3 flex items-center gap-3">
               <div className="w-2 h-full min-h-[40px] bg-green-500 rounded-full"></div>
               <span className="font-serif font-bold text-lg text-green-900">{item.name}</span>
            </div>
            <div className="md:w-2/3">
              <p className="text-green-800">{item.benefit}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ingredients;