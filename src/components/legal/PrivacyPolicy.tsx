import React from 'react';
import Container from '../ui/Container';

const PrivacyPolicy: React.FC = () => {
  return (
    <section className="py-12 bg-white">
      <Container>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
        <div className="prose prose-lg text-gray-700 max-w-none">
          <p>Last updated: January 2025</p>
          
          <h3>1. Introduction</h3>
          <p>Welcome to MaxOffersNow. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.</p>

          <h3>2. Information We Collect</h3>
          <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:</p>
          <ul>
            <li><strong>Technical Data:</strong> Includes internet protocol (IP) address, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform and other technology on the devices you use to access this website.</li>
            <li><strong>Usage Data:</strong> Includes information about how you use our website, products and services.</li>
            <li><strong>Marketing and Communications Data:</strong> Includes your preferences in receiving marketing from us and our third parties and your communication preferences.</li>
          </ul>

          <h3>3. How We Use Your Data</h3>
          <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
          <ul>
            <li>To improve our website and content.</li>
            <li>To manage our relationship with you.</li>
            <li>To administer and protect our business and this website.</li>
            <li>To deliver relevant website content and advertisements to you and measure or understand the effectiveness of the advertising we serve to you.</li>
          </ul>

          <h3>4. Affiliate Disclosure & Third-Party Links</h3>
          <p>MaxOffersNow participates in various affiliate marketing programs, which means we may get paid commissions on editorially chosen products purchased through our links to retailer sites.</p>
          <p>This website may include links to third-party websites, plug-ins, and applications. Clicking on those links or enabling those connections may allow third parties to collect or share data about you. We do not control these third-party websites and are not responsible for their privacy statements. When you leave our website, we encourage you to read the privacy policy of every website you visit.</p>

          <h3>5. Cookies</h3>
          <p>You can set your browser to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable or refuse cookies, please note that some parts of this website may become inaccessible or not function properly.</p>

          <h3>6. Data Security</h3>
          <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.</p>

          <h3>7. Contact Us</h3>
          <p>If you have any questions about this privacy policy or our privacy practices, please contact us via the email provided on our contact page.</p>
        </div>
      </Container>
    </section>
  );
};

export default PrivacyPolicy;
