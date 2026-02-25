import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiFacebook, FiTwitter, FiInstagram, FiMail, FiPhone, FiMapPin, FiChevronRight } from 'react-icons/fi';
import { useSiteSettings } from '../../context/AdminAuthContext';
import { useState, useEffect } from 'react';
import api from '../../utils/api';

const Footer = () => {
  const { settings } = useSiteSettings();
  const [regions, setRegions] = useState([]);

  useEffect(() => {
    fetchRegions();
  }, []);

  const fetchRegions = async () => {
    try {
      const res = await api.get('/treks/regions');
      setRegions(res.data.data || []);
    } catch (error) {
      console.error('Error fetching regions:', error);
    }
  };

  const safeSettings = settings || {
    siteName: 'Midnight Trekkers',
    contactAddress: 'Dehradun, Uttarakhand',
    contactPhone: '+91 98765 43210',
    contactEmail: 'info@midnighttrekkers.com',
    socialFacebook: '',
    socialTwitter: '',
    socialInstagram: ''
  };

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">
      {/* Top Banner */}
      <div className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold mb-2">Ready for your next adventure?</h2>
            <p className="opacity-90">Join us for the experience of a lifetime.</p>
          </div>
          <Link to="/contact" className="mt-4 md:mt-0 bg-white text-primary px-8 py-3 rounded-md font-bold hover:bg-gray-100 transition-colors shadow-lg uppercase tracking-wider text-sm">
            Get In Touch
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <img src="/logo.png" alt="Logo" className="h-28 w-auto object-contain" />
              <span className="text-2xl font-display font-bold text-gray-800">
                {safeSettings.siteName}
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Midnight Trekkers is your trusted companion for Sahyadri adventures across Maharashtra. We explore majestic forts, thrilling night treks, and breathtaking sunrise viewpoints while prioritizing safety, eco-friendly trekking, and unforgettable experiences for every explorer.
            </p>
            <div className="flex space-x-4">
              {safeSettings.socialFacebook && <SocialIcon Icon={FiFacebook} href={safeSettings.socialFacebook} />}
              {safeSettings.socialTwitter && <SocialIcon Icon={FiTwitter} href={safeSettings.socialTwitter} />}
              {safeSettings.socialInstagram && <SocialIcon Icon={FiInstagram} href={safeSettings.socialInstagram} />}
              <SocialIcon Icon={FiMail} href={`mailto:${safeSettings.contactEmail}`} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gray-800 mb-6 uppercase tracking-wider text-sm relative inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-8 h-1 bg-primary transform translate-y-2"></span>
            </h4>
            <ul className="space-y-3">
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/treks">All Treks</FooterLink>
              <FooterLink to="/about">About Us</FooterLink>
              <FooterLink to="/blog">Blog</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
            </ul>
          </div>

          {/* Popular Treks - Dynamic */}
          <div>
            <h4 className="font-bold text-gray-800 mb-6 uppercase tracking-wider text-sm relative inline-block">
              Explore Treks
              <span className="absolute bottom-0 left-0 w-8 h-1 bg-primary transform translate-y-2"></span>
            </h4>
            <ul className="space-y-3">
              <FooterLink to="/treks?category=Weekend">Weekend Treks</FooterLink>
              <FooterLink to="/treks?category=Corporate">Corporate Tours</FooterLink>
              {/* Dynamic regions from database */}
              {regions.slice(0, 4).map((region) => (
                <FooterLink key={region} to={`/treks?region=${encodeURIComponent(region)}`}>
                  {region} Treks
                </FooterLink>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-gray-800 mb-6 uppercase tracking-wider text-sm relative inline-block">
              Contact Us
              <span className="absolute bottom-0 left-0 w-8 h-1 bg-primary transform translate-y-2"></span>
            </h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li className="flex items-start">
                <FiMapPin className="mt-1 mr-3 text-primary flex-shrink-0" />
                <span className="whitespace-pre-line">
                  {safeSettings.contactAddress}
                </span>
              </li>
              <li className="flex items-center">
                <FiPhone className="mr-3 text-primary flex-shrink-0" />
                <span>{safeSettings.contactPhone}</span>
              </li>
              <li className="flex items-center">
                <FiMail className="mr-3 text-primary flex-shrink-0" />
                <span>{safeSettings.contactEmail}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <p>&copy; {new Date().getFullYear()} {safeSettings.siteName}™. All rights reserved.</p>
            <div className="mt-2 text-xs flex flex-col sm:flex-row items-center sm:space-x-2">
              <span className="opacity-70">
                Founded by <span className="font-semibold text-gray-700">Vitthal & Haris</span>
              </span>
              <span className="hidden sm:inline opacity-30">|</span>
              <span className="opacity-70">
                Designed & Developed by <a href="#" className="font-bold text-gray-800 hover:text-primary transition-colors">Divyansh</a>
              </span>
            </div>
          </div>
          <div className="flex space-x-6">
            <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-primary transition-colors">Contact Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ Icon, href }) => (
  <motion.a
    href={href || '#'}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ y: -3 }}
    className="w-10 h-10 rounded-full bg-white text-gray-500 hover:text-white hover:bg-primary transition-all shadow-sm flex items-center justify-center border border-gray-200"
  >
    <Icon size={18} />
  </motion.a>
);

const FooterLink = ({ to, children }) => (
  <li>
    <Link to={to} className="text-gray-500 hover:text-primary transition-colors text-sm flex items-center group">
      <FiChevronRight className="mr-2 text-gray-300 group-hover:text-primary transition-colors" size={14} />
      {children}
    </Link>
  </li>
);

export default Footer;
