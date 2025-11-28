import React from 'react';
import Container from '../ui/Container';

const Disclaimer: React.FC = () => {
  return (
    <section className="py-12 bg-white">
      <Container>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-8">Disclaimer</h1>
        <div className="prose prose-lg text-gray-700 max-w-none">
          <div className="p-6 bg-red-50 border-l-4 border-red-500 mb-8">
             <p className="font-bold text-red-800 mb-2">Important Medical Disclaimer</p>
             <p className="text-red-700 text-sm">The content on MaxOffersNow is strictly for informational purposes. It is not intended to substitute for professional medical advice, diagnosis, or treatment.</p>
          </div>

          <h3>General Disclaimer</h3>
          <p>MaxOffersNow ("we", "us", or "our") provides this website as a service. While the information contained within the site is periodically updated, no guarantee is given that the information provided in this website is correct, complete, and/or up-to-date.</p>
          <p>The materials contained on this website are provided for general information purposes only and do not constitute legal or other professional advice on any subject matter. MaxOffersNow does not accept any responsibility for any loss which may arise from reliance on information contained on this site.</p>

          <h3>Medical & Health Disclaimer</h3>
          <p>All content found on the MaxOffersNow website, including: text, images, audio, or other formats were created for informational purposes only. The Content is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on this Website.</p>
          <p>If you think you may have a medical emergency, call your doctor, go to the emergency department, or call 911 immediately. MaxOffersNow does not recommend or endorse any specific tests, physicians, products, procedures, opinions, or other information that may be mentioned on MaxOffersNow. Reliance on any information provided by MaxOffersNow, MaxOffersNow employees, contracted writers, or medical professionals presenting content for publication to MaxOffersNow is solely at your own risk.</p>

          <h3>Affiliate Disclosure</h3>
          <p>MaxOffersNow is a participant in various affiliate programs designed to provide a means for sites to earn advertising fees by advertising and linking to products. This means that if you follow a link to a specific product and make a purchase, we may receive a commission.</p>
          <p>Our editorial content is not influenced by advertisers or affiliate partnerships. We conduct thorough research to provide honest, helpful reviews. However, you should assume that any link leading to a product or service is an affiliate link and that we will receive compensation from your purchase.</p>
          <p>We are not responsible for the quality, accuracy, timeliness, reliability or any other aspect of these products and services. You should verify any product claim, statistic, quote or other representation about a product or service with the manufacturer, provider or party in question.</p>

          <h3>Testimonials Disclosure</h3>
          <p>Testimonials appearing on this site are received via text, audio or video submission. They are individual experiences, reflecting real life experiences of those who have used our products and/or services in some way or another. However, they are individual results and results do vary. We do not claim that they are typical results that consumers will generally achieve. The testimonials are not necessarily representative of all of those who will use our products and/or services.</p>
        </div>
      </Container>
    </section>
  );
};

export default Disclaimer;
