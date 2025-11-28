import React from 'react';
import { CONTENT } from '../constants';

const SocialProof: React.FC = () => {
  return (
    <div className="grid md:grid-cols-3 gap-6 mt-8">
      {CONTENT.testimonials.map((t, i) => (
        <div key={i} className="bg-gray-50 p-6 rounded-lg relative">
          <div className="text-yellow-400 flex gap-1 mb-3">
            {[1, 2, 3, 4, 5].map((s) => (
              <svg key={s} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="text-gray-700 italic mb-4">"{t.text}"</p>
          <div className="flex items-center gap-3 mt-auto">
             <div className="w-10 h-10 bg-gray-300 rounded-full overflow-hidden">
                <img src={`https://picsum.photos/seed/${t.name.replace(' ', '')}/100/100`} alt={t.name} />
             </div>
             <div>
               <p className="font-bold text-gray-900 text-sm">{t.name}</p>
               <p className="text-xs text-gray-500">{t.location} • <span className="text-green-600">Verified Buyer</span></p>
             </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SocialProof;