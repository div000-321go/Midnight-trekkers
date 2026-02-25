import { motion } from 'framer-motion';
import { useSiteSettings } from '../context/AdminAuthContext';

const PrivacyPolicy = () => {
  const { settings } = useSiteSettings();
  const siteName = settings?.siteName || 'Midnight Trekkers';

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gray-900 text-white overflow-hidden mb-12">
        <div className="absolute inset-0 z-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80"
            alt="Mountains"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            Privacy Policy
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-300"
          >
            Effective Date: 21 February 2026
          </motion.p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-none"
        >
          <div className="bg-gray-800/50 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-white/5 shadow-2xl">
            <p className="text-gray-300 mb-8 leading-relaxed text-lg">
              Welcome to <strong>{siteName}</strong>. Your privacy is very important to us. This Privacy Policy explains how we collect, use, store, and protect your personal information when you visit our website, register for treks, or interact with our services.
            </p>

            <p className="text-gray-300 mb-12 leading-relaxed text-lg">
              By using our website, you agree to the practices described in this policy.
            </p>

            <div className="space-y-12 text-gray-300">
              <PolicySection title="1. Information We Collect">
                <p className="mb-4 text-lg">We may collect the following types of personal information:</p>

                <h4 className="text-white font-semibold mb-2 text-xl mt-6">a) Personal Details</h4>
                <ul className="list-disc pl-6 mb-6 space-y-2 text-lg">
                  <li>Full Name</li>
                  <li>Phone Number</li>
                  <li>Email Address</li>
                  <li>Age / Date of Birth</li>
                  <li>Gender (optional)</li>
                  <li>Emergency Contact Details</li>
                </ul>

                <h4 className="text-white font-semibold mb-2 text-xl mt-6">b) Booking Information</h4>
                <ul className="list-disc pl-6 mb-6 space-y-2 text-lg">
                  <li>Trek selected</li>
                  <li>Booking dates</li>
                  <li>Number of participants</li>
                  <li>Special medical conditions (if provided)</li>
                </ul>

                <h4 className="text-white font-semibold mb-2 text-xl mt-6">c) Payment Information</h4>
                <p className="mb-6 text-lg">Payments are processed through secure third-party payment gateways. We do not store your card or UPI details on our servers.</p>

                <h4 className="text-white font-semibold mb-2 text-xl mt-6">d) Technical Information</h4>
                <p className="text-lg leading-relaxed">When you visit our website, we automatically collect IP Address, Browser type, Device type, Pages visited, and Date & time of visit. This helps us improve website performance and security.</p>
              </PolicySection>

              <PolicySection title="2. How We Use Your Information">
                <p className="mb-4 text-lg">We use your data for the following purposes:</p>
                <ul className="list-disc pl-6 space-y-2 text-lg">
                  <li>To confirm trek bookings</li>
                  <li>To contact you regarding trek updates</li>
                  <li>To send itinerary and meeting details</li>
                  <li>For safety and emergency coordination</li>
                  <li>For customer support</li>
                  <li>To improve our website and services</li>
                  <li>To prevent fraud or misuse</li>
                </ul>
                <p className="mt-6 font-bold text-primary text-xl">We never sell your personal information to any third party.</p>
              </PolicySection>

              <PolicySection title="3. Cookies Policy">
                <p className="mb-4 text-lg">Our website uses cookies to:</p>
                <ul className="list-disc pl-6 space-y-2 text-lg">
                  <li>Keep you logged in</li>
                  <li>Improve website speed</li>
                  <li>Understand visitor behavior</li>
                  <li>Remember your preferences</li>
                </ul>
                <p className="mt-4 text-lg leading-relaxed">You may disable cookies in your browser settings, but some features of the website may not function properly.</p>
              </PolicySection>

              <PolicySection title="4. Data Sharing">
                <p className="mb-4 text-lg">We may share limited information only when necessary:</p>
                <ul className="list-disc pl-6 space-y-2 text-lg">
                  <li>With trek leaders and coordinators (for safety management)</li>
                  <li>With transportation partners (only name & contact)</li>
                  <li>With payment gateway providers (for secure transactions)</li>
                  <li>If required by law or government authorities</li>
                </ul>
                <p className="mt-4 text-lg leading-relaxed">We do not share your data for advertising or marketing by third parties.</p>
              </PolicySection>

              <PolicySection title="5. Data Security">
                <p className="mb-4 text-lg">We implement appropriate security measures including:</p>
                <ul className="list-disc pl-6 space-y-2 text-lg">
                  <li>Secure database storage</li>
                  <li>Encrypted connections (HTTPS)</li>
                  <li>Restricted admin access</li>
                  <li>Regular monitoring</li>
                </ul>
                <p className="mt-6 italic text-lg leading-relaxed text-gray-400">While we try our best to protect your information, no online system can be 100% secure.</p>
              </PolicySection>

              <PolicySection title="6. Medical & Safety Information">
                <p className="text-lg leading-relaxed">If you provide medical details (like asthma, allergies, injuries), it will be used only for emergency safety purposes during the trek and handled confidentially. Participants are responsible for providing accurate health information.</p>
              </PolicySection>

              <PolicySection title="7. Your Rights">
                <p className="mb-4 text-lg">You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2 text-lg">
                  <li>Request access to your data</li>
                  <li>Update your details</li>
                  <li>Ask us to delete your account information</li>
                  <li>Opt-out of promotional messages</li>
                </ul>
                <p className="mt-4 text-lg leading-relaxed">You can request this by contacting us.</p>
              </PolicySection>

              <PolicySection title="8. Third-Party Links">
                <p className="text-lg leading-relaxed">Our website may contain links to Instagram, WhatsApp, or other external platforms. We are not responsible for the privacy practices of those websites.</p>
              </PolicySection>

              <PolicySection title="9. Children's Privacy">
                <p className="text-lg leading-relaxed">Our services are not intended for children under 13 years of age without parental or guardian permission.</p>
              </PolicySection>

              <PolicySection title="10. Policy Updates">
                <p className="text-lg leading-relaxed">We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.</p>
              </PolicySection>

              <PolicySection title="11. Contact Us">
                <p className="mb-6 text-lg">If you have any questions about this Privacy Policy, please contact:</p>
                <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                  <p className="font-bold text-white mb-2 text-xl">{siteName}</p>
                  <p className="text-lg mb-1 text-gray-300">Email: <a href="mailto:midnighttrekkers2024@gmail.com" className="text-primary hover:text-primary/80 transition-colors font-medium">midnighttrekkers2024@gmail.com</a></p>
                  <p className="text-lg text-gray-300">Phone/WhatsApp: <a href="tel:+918104559751" className="text-primary hover:text-primary/80 transition-colors font-medium">+91-8104559751</a></p>
                </div>
              </PolicySection>

              <div className="pt-10 border-t border-white/10 text-center text-gray-500 text-sm">
                <p>By using our website and booking treks, you consent to this Privacy Policy.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

const PolicySection = ({ title, children }) => (
  <div className="border-b border-white/5 pb-12 last:border-0 last:pb-0">
    <h3 className="text-3xl font-bold text-white mb-6 font-display">{title}</h3>
    <div className="text-gray-400 leading-relaxed">
      {children}
    </div>
  </div>
);

export default PrivacyPolicy;
