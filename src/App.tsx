import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ContentBlock from './components/ContentBlock';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import Ingredients from './components/Ingredients';
import SocialProof from './components/SocialProof';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import StickyFooter from './components/StickyFooter';
import Button from './components/ui/Button';
import PrivacyPolicy from './components/legal/PrivacyPolicy';
import TermsOfService from './components/legal/TermsOfService';
import Disclaimer from './components/legal/Disclaimer';
import { CONTENT } from './constants';
import { PageView } from './types';

function App() {
  const [currentView, setCurrentView] = useState<PageView>('home');

  const handleNavigate = (view: PageView) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header onNavigate={handleNavigate} />
      
      <main className="flex-grow">
        {currentView === 'home' && (
          <>
            <Hero />

            {/* What Is Section */}
            <ContentBlock 
              title={CONTENT.whatIs.title} 
              content={CONTENT.whatIs.paragraphs}
              bgGray={true}
              ctaText="Learn More About NerveFlow"
            />

            {/* How It Works */}
            <ContentBlock title={CONTENT.howItWorks.title} id="how-it-works">
               <p className="text-lg text-gray-700 max-w-3xl">{CONTENT.howItWorks.description}</p>
               <HowItWorks />
               <div className="mt-10 text-center">
                 <Button text="See The Science" variant="secondary" />
               </div>
            </ContentBlock>

            {/* Benefits */}
            <ContentBlock title="Experience The Difference" bgGray={true}>
              <div className="flex flex-col md:flex-row gap-8 items-center">
                 <div className="w-full md:w-1/2">
                   <p className="text-gray-700 text-lg mb-4">Imagine waking up without that stiff, tingling sensation. NerveFlow users report significant improvements in their daily quality of life.</p>
                   <Benefits />
                   <div className="mt-8">
                     <Button text="Claim Your Discount" />
                   </div>
                 </div>
                 <div className="w-full md:w-1/2 rounded-xl overflow-hidden shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-500">
                   <img src="https://picsum.photos/seed/happycouple/600/400" alt="Active seniors hiking" className="w-full h-auto" />
                 </div>
              </div>
            </ContentBlock>

            {/* Ingredients */}
            <ContentBlock title={CONTENT.ingredients.title} id="ingredients">
              <Ingredients />
              <div className="mt-10 text-center">
                <Button text="Check Ingredient Safety" variant="secondary" />
              </div>
            </ContentBlock>

            {/* Proof/Trust */}
            <ContentBlock title={CONTENT.proof.title} bgGray={true}>
               <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center mt-6">
                  {CONTENT.proof.points.map((point, i) => (
                    <div key={i} className="bg-white p-4 rounded-lg shadow-sm flex flex-col items-center justify-center gap-2">
                       <div className="w-8 h-8 text-green-600 bg-green-50 rounded-full flex items-center justify-center">
                         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                       </div>
                       <span className="text-sm font-bold text-gray-800">{point}</span>
                    </div>
                  ))}
               </div>
            </ContentBlock>

            {/* Social Proof */}
            <ContentBlock title="What Real Users Are Saying" id="reviews">
               <SocialProof />
               <div className="mt-10 text-center">
                  <Button text="Read More Success Stories" />
               </div>
            </ContentBlock>

            {/* FAQ */}
            <ContentBlock title="Frequently Asked Questions" bgGray={true} id="faq">
               <FAQ />
               <div className="mt-10 text-center">
                  <Button text="Ask A Question" variant="secondary" />
               </div>
            </ContentBlock>

            {/* Final CTA */}
            <section className="py-20 bg-gray-900 text-white text-center">
               <div className="max-w-3xl mx-auto px-6">
                  <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">{CONTENT.finalCta.headline}</h2>
                  <p className="text-xl text-gray-300 mb-8">{CONTENT.finalCta.text}</p>
                  
                  <div className="bg-orange-900/50 border border-orange-500/30 p-4 rounded-lg inline-block mb-8">
                    <p className="text-orange-300 font-bold animate-pulse">🔥 {CONTENT.finalCta.urgency}</p>
                  </div>

                  <div className="flex flex-col items-center gap-4">
                     <Button text="Get NerveFlow at 70% OFF" variant="primary" fullWidth className="max-w-md py-4 text-xl shadow-orange-500/20" />
                     <p className="text-sm text-gray-500 mt-2">60-Day Money-Back Guarantee • Secure Checkout</p>
                     <img src="https://picsum.photos/seed/trustbadges/400/50" alt="Trust Badges" className="opacity-50 grayscale mt-4 h-8 object-contain" />
                  </div>
               </div>
            </section>
          </>
        )}

        {currentView === 'privacy' && <PrivacyPolicy />}
        {currentView === 'terms' && <TermsOfService />}
        {currentView === 'disclaimer' && <Disclaimer />}

      </main>

      <Footer onNavigate={handleNavigate} />
      {currentView === 'home' && <StickyFooter />}
    </div>
  );
}

export default App;
