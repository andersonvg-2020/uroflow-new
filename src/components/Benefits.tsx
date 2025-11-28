import React from 'react';
import { CONTENT } from '../constants';

const Benefits: React.FC = () => {
  return (
    <ul className="grid md:grid-cols-2 gap-4 mt-6">
      {CONTENT.benefits.map((benefit, index) => (
        <li key={index} className="flex items-start gap-3">
          <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <span className="text-gray-700 font-medium">{benefit}</span>
        </li>
      ))}
    </ul>
  );
};

export default Benefits;