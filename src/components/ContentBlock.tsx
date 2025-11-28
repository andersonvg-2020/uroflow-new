import React from 'react';
import Container from './ui/Container';
import Button from './ui/Button';

interface ContentBlockProps {
  title: string;
  content?: string[];
  children?: React.ReactNode;
  bgGray?: boolean;
  ctaText?: string;
  id?: string;
}

const ContentBlock: React.FC<ContentBlockProps> = ({ 
  title, 
  content, 
  children, 
  bgGray = false,
  ctaText,
  id
}) => {
  return (
    <section id={id} className={`py-12 md:py-16 ${bgGray ? 'bg-gray-50 border-y border-gray-200' : 'bg-white'}`}>
      <Container>
        <h3 className="font-serif text-2xl md:text-3xl font-bold text-gray-900 mb-6">
          {title}
        </h3>
        
        {content && (
          <div className="prose prose-lg text-gray-700 max-w-none mb-8">
            {content.map((p, i) => <p key={i} className="mb-4 leading-relaxed">{p}</p>)}
          </div>
        )}

        {children}

        {ctaText && (
          <div className="mt-8 text-center">
            <Button text={ctaText} />
          </div>
        )}
      </Container>
    </section>
  );
};

export default ContentBlock;