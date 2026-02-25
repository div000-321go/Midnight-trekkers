import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiChevronDown, FiMail, FiPhone } from 'react-icons/fi';
import { useState, useEffect, useRef } from 'react';
import { useSiteSettings } from '../../context/AdminAuthContext';
import api from '../../utils/api';

const Navbar = () => {
  const { settings } = useSiteSettings();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [weekendDropdownOpen, setWeekendDropdownOpen] = useState(false);
  const [mobileWeekendOpen, setMobileWeekendOpen] = useState(false);
  const [regions, setRegions] = useState([]);
  const location = useLocation();
  const dropdownRef = useRef(null);

  useEffect(() => {
    fetchRegions();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setWeekendDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchRegions = async () => {
    try {
      const res = await api.get('/treks/regions?category=Weekend');
      setRegions(res.data.data || []);
    } catch (error) {
      console.error('Error fetching regions:', error);
    }
  };

  return (
    <>
      {/* Top Bar - Contact Info */}
      <div className="bg-primary text-white py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs font-medium">
          <div className="flex space-x-6">
            <span className="flex items-center"><FiPhone className="mr-2" /> {settings.contactPhone}</span>
            <span className="flex items-center"><FiMail className="mr-2" /> {settings.contactEmail}</span>
          </div>
          <div className="flex space-x-4">
            <Link to="/about" className="hover:underline">About Us</Link>
            <Link to="/blog" className="hover:underline">Blog</Link>
            <Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link>
          </div>
        </div>
      </div>

      <nav className="sticky top-0 left-0 right-0 z-50 bg-white shadow-nav border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="flex items-center space-x-2">
                <img src="/logo.png" alt="Logo" className="h-20 w-20 object-contain" />
                <div className="flex flex-col">
                  <span className="text-2xl font-display font-bold text-primary leading-none">
                    {settings.siteName}
                  </span>
                  <span className="text-[10px] text-gray-500 font-medium tracking-wider uppercase">
                    Safest & Trusted Adventure Provider
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <div className="flex items-center space-x-6">
                <NavLink to="/treks?category=Corporate">CORPORATE</NavLink>
                <NavLink to="/blog">BLOG</NavLink>

                {/* Weekend Treks with Dropdown */}
                <div
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setWeekendDropdownOpen(true)}
                  onMouseLeave={() => setWeekendDropdownOpen(false)}
                >
                  <button className="flex items-center space-x-1 nav-link uppercase text-sm font-bold tracking-wide group py-6 h-full">
                    <span>WEEKEND TREKS</span>
                    <FiChevronDown
                      className={`transition-transform duration-200 ${weekendDropdownOpen ? 'rotate-180 text-primary' : ''}`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {weekendDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-0 w-64 bg-white rounded-b-lg shadow-xl border-t-2 border-primary overflow-hidden"
                      >
                        <Link
                          to="/treks?category=Weekend"
                          className="block px-6 py-3 text-gray-700 hover:text-primary hover:bg-green-50 transition-colors font-medium border-b border-gray-100"
                          onClick={() => setWeekendDropdownOpen(false)}
                        >
                          All Weekend Treks
                        </Link>
                        {regions.length > 0 && regions.map((region) => (
                          <Link
                            key={region}
                            to={`/treks?category=Weekend&region=${encodeURIComponent(region)}`}
                            className="block px-6 py-3 text-gray-600 hover:text-primary hover:bg-green-50 transition-colors text-sm"
                            onClick={() => setWeekendDropdownOpen(false)}
                          >
                            {region}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <NavLink to="/contact">CONTACT</NavLink>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-gray-700 hover:text-primary transition-colors p-2"
            >
              {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 shadow-lg"
            >
              <div className="px-4 py-4 space-y-4">
                <MobileNavLink to="/" onClick={() => setMobileMenuOpen(false)}>
                  Home
                </MobileNavLink>

                <MobileNavLink to="/treks?category=Corporate" onClick={() => setMobileMenuOpen(false)}>
                  Corporate Treks
                </MobileNavLink>

                <MobileNavLink to="/blog" onClick={() => setMobileMenuOpen(false)}>
                  Blog
                </MobileNavLink>

                {/* Weekend Treks Expandable */}
                <div>
                  <button
                    onClick={() => setMobileWeekendOpen(!mobileWeekendOpen)}
                    className="flex items-center justify-between w-full text-gray-700 font-bold py-2"
                  >
                    <span>WEEKEND TREKS</span>
                    <FiChevronDown
                      className={`transition-transform duration-200 ${mobileWeekendOpen ? 'rotate-180 text-primary' : ''}`}
                    />
                  </button>
                  <AnimatePresence>
                    {mobileWeekendOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="pl-4 mt-2 space-y-2 border-l-2 border-primary"
                      >
                        <Link
                          to="/treks?category=Weekend"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block text-gray-600 hover:text-primary py-2"
                        >
                          All Weekend Treks
                        </Link>
                        {regions.map((region) => (
                          <Link
                            key={region}
                            to={`/treks?category=Weekend&region=${encodeURIComponent(region)}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block text-gray-600 hover:text-primary py-2"
                          >
                            {region}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <MobileNavLink to="/about" onClick={() => setMobileMenuOpen(false)}>
                  About Us
                </MobileNavLink>

                <MobileNavLink to="/contact" onClick={() => setMobileMenuOpen(false)}>
                  Contact Us
                </MobileNavLink>

                <MobileNavLink to="/privacy-policy" onClick={() => setMobileMenuOpen(false)}>
                  Privacy Policy
                </MobileNavLink>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

// Desktop nav link component
const NavLink = ({ to, children }) => (
  <Link
    to={to}
    className="nav-link uppercase text-sm font-bold tracking-wide"
  >
    {children}
  </Link>
);

// Mobile nav link component
const MobileNavLink = ({ to, onClick, children }) => (
  <Link
    to={to}
    onClick={onClick}
    className="block text-gray-700 hover:text-primary font-bold uppercase py-2"
  >
    {children}
  </Link>
);

export default Navbar;
