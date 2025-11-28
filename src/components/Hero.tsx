import React from 'react';
import { CONTENT, PRODUCT_DETAILS } from '../constants';
import Container from './ui/Container';
import Button from './ui/Button';

const Hero: React.FC = () => {
  return (
    <section className="pt-8 pb-12 bg-white">
      <Container>
        {/* Breadcrumbs / Category */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6 font-medium">
          <span className="uppercase tracking-wider text-brand-600">Health</span>
          <span>/</span>
          <span>Supplements</span>
          <span>/</span>
          <span>Nerve Health</span>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
          {CONTENT.headline}
        </h1>

        {/* Subhead */}
        <h2 className="text-lg md:text-2xl text-gray-600 mb-6 leading-relaxed">
          {CONTENT.subheadline}
        </h2>

        {/* Author Meta */}
        <div className="flex items-center gap-4 mb-8 py-4 border-y border-gray-100">
          <img 
            src="https://picsum.photos/seed/author1/100/100" 
            alt={PRODUCT_DETAILS.author} 
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="text-sm">
            <p className="font-medium text-gray-900">By {PRODUCT_DETAILS.author}</p>
            <p className="text-gray-500">Updated: {PRODUCT_DETAILS.updatedDate} • <span className="text-green-600 font-medium">Fact Checked ✔</span></p>
          </div>
        </div>

        {/* Featured Image */}
        <div className="relative w-full aspect-[16/9] md:aspect-[2/1] bg-gray-100 rounded-lg overflow-hidden mb-10 shadow-lg">
             <img 
                src="https://picsum.photos/seed/nervorelief/1200/600" 
                alt="NerveFlow Supplement Bottle" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 right-4 bg-brand-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">
                Editor's Top Pick
              </div>
        </div>

        {/* Intro Text */}
        <div className="prose prose-lg text-gray-700 max-w-none">
          {CONTENT.intro.map((paragraph, index) => (
            <p key={index} className="mb-4">{paragraph}</p>
          ))}
          <div className="my-8 p-6 bg-brand-50 border-l-4 border-brand-600 rounded-r-lg">
             <p className="font-bold text-brand-900 mb-2">Short on time?</p>
             <p className="mb-4">Check out the official NerveFlow availability to see if it's currently in stock for your region.</p>
             <a href={PRODUCT_DETAILS.affiliateLink} className="text-cta hover:underline font-bold">Check NerveFlow Availability &raquo;</a>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;