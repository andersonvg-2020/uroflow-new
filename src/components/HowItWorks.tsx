import React from 'react';
import { CONTENT } from '../constants';

const HowItWorks: React.FC = () => {
  return (
    <div className="grid md:grid-cols-3 gap-8 mt-8">
      {CONTENT.howItWorks.points.map((point, index) => (
        <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center font-bold text-xl mb-4">
            {index + 1}
          </div>
          <h4 className="font-bold text-lg text-gray-900 mb-2">{point.title}</h4>
          <p className="text-gray-600 leading-relaxed">{point.text}</p>
        </div>
      ))}
    </div>
  );
};

export default HowItWorks;