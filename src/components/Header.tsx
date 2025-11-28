import React from 'react';
import Container from './ui/Container';
import { PageView } from '../types';

interface HeaderProps {
  onNavigate?: (view: PageView) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  return (
    <header className="bg-white border-b border-gray-200 py-4 sticky top-0 z-40 shadow-sm">
      <Container className="flex items-center justify-between">
        <button 
          onClick={() => onNavigate?.('home')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
           <div className="w-8 h-8 bg-brand-600 rounded-sm flex items-center justify-center text-white font-serif font-bold text-xl">
             M
           </div>
           <span className="font-serif font-bold text-xl text-gray-900 tracking-tight">MaxOffers<span className="text-brand-600">Now</span></span>
        </button>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <button onClick={() => onNavigate?.('home')} className="hover:text-brand-600 cursor-pointer">Reviews</button>
          <button onClick={() => onNavigate?.('home')} className="hover:text-brand-600 cursor-pointer">Wellness</button>
          <button onClick={() => onNavigate?.('home')} className="hover:text-brand-600 cursor-pointer">Supplements</button>
        </nav>
      </Container>
    </header>
  );
};

export default Header;
