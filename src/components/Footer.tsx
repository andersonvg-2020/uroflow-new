import React from 'react';
import Container from './ui/Container';
import { PageView } from '../types';

interface FooterProps {
  onNavigate: (view: PageView) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 pb-24 md:pb-12">
      <Container>
        <div className="grid md:grid-cols-2 gap-8 mb-8 border-b border-gray-800 pb-8">
           <div>
             <h4 className="text-white font-serif font-bold text-lg mb-4">MaxOffersNow</h4>
             <p className="text-sm leading-relaxed">Dedicated to providing honest, science-backed reviews of the latest health supplements. We believe in transparency and empowering you to make the best decisions for your body.</p>
           </div>
           <div className="text-center md:text-right">
              <p className="text-sm">&copy; {new Date().getFullYear()} MaxOffersNow. All Rights Reserved.</p>
              <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-end mt-4 text-sm items-center">
                 <button onClick={() => onNavigate('privacy')} className="hover:text-white transition-colors">Privacy Policy</button>
                 <button onClick={() => onNavigate('terms')} className="hover:text-white transition-colors">Terms of Service</button>
                 <button onClick={() => onNavigate('disclaimer')} className="hover:text-white transition-colors">Disclaimer</button>
              </div>
           </div>
        </div>
        <div className="text-xs text-gray-500 space-y-2">
          <p>Disclaimer: The content on this website is for informational purposes only and is not intended to substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.</p>
          <p>Advertising Disclosure: This page may contain affiliate links. If you purchase a product through these links, we may earn a small commission at no additional cost to you. This helps support our editorial team.</p>
          <p>FDA Disclaimer: These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
