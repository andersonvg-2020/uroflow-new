import React from 'react';
import Container from '../ui/Container';

const TermsOfService: React.FC = () => {
  return (
    <section className="py-12 bg-white">
      <Container>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
        <div className="prose prose-lg text-gray-700 max-w-none">
          <p>Last updated: January 2025</p>

          <h3>1. Agreement to Terms</h3>
          <p>By accessing our website MaxOffersNow, you agree to be bound by these Terms of Service and to comply with all applicable laws and regulations. If you do not agree with these terms, you are prohibited from using or accessing this site.</p>

          <h3>2. Intellectual Property Rights</h3>
          <p>The content, layout, design, data, databases and graphics on this website are protected by United States and other international intellectual property laws and are owned by MaxOffersNow or its licensors. Unless expressly permitted in writing, you may not copy, modify, reproduce, or republish any material from this site.</p>

          <h3>3. Educational and Informational Purposes Only</h3>
          <p>The information provided on this website is for educational and informational purposes only and is not intended as medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on this website.</p>

          <h3>4. Affiliate Disclosure</h3>
          <p>MaxOffersNow contains affiliate links. If you make a purchase through these links, we may earn a commission at no extra cost to you. We only recommend products and services that we trust and believe will add value to our readers. However, we are not responsible for the quality, accuracy, timeliness, reliability or any other aspect of these products and services.</p>

          <h3>5. Limitation of Liability</h3>
          <p>In no event shall MaxOffersNow or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on MaxOffersNow's website, even if MaxOffersNow or a MaxOffersNow authorized representative has been notified orally or in writing of the possibility of such damage.</p>

          <h3>6. Accuracy of Materials</h3>
          <p>The materials appearing on MaxOffersNow's website could include technical, typographical, or photographic errors. MaxOffersNow does not warrant that any of the materials on its website are accurate, complete or current. MaxOffersNow may make changes to the materials contained on its website at any time without notice.</p>

          <h3>7. Governing Law</h3>
          <p>These terms and conditions are governed by and construed in accordance with the laws of the United States and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.</p>
        </div>
      </Container>
    </section>
  );
};

export default TermsOfService;
