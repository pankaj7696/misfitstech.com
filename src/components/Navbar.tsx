import { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', name: 'Overview' },
    { id: 'namaafin', name: 'Ventures' },
    { id: 'philosophy', name: 'Philosophy' },
    { id: 'team', name: 'Team' },
    { id: 'contact', name: 'Contact' },
  ];

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'clean-glass border-b border-white/5 py-3.5 shadow-xl' 
          : 'bg-transparent py-6'
      }`}
    >
      {/* Scroll Progress Indicator */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-brand-blue via-brand-indigo to-brand-teal origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <div 
          onClick={() => handleScrollTo('hero')}
          className="flex items-center space-x-1.5 cursor-pointer group"
        >
          <span className="font-display font-bold text-xl tracking-tight text-white flex items-center">
            Misfits<span className="text-brand-indigo font-normal font-sans ml-1">Tech</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue ml-1.5 group-hover:scale-125 transition-transform duration-300" />
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleScrollTo(link.id)}
              className={`font-sans text-xs uppercase tracking-wider relative py-1 cursor-pointer transition-colors duration-200 ${
                activeSection === link.id
                  ? 'text-white font-medium'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {link.name}
              {activeSection === link.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-brand-blue"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
          <button 
            onClick={() => handleScrollTo('contact')}
            className="font-sans text-xs font-semibold text-white bg-brand-blue hover:bg-blue-600 px-5 py-2.5 rounded-sm transition-all duration-200 cursor-pointer shadow-md hover:shadow-lg hover:shadow-brand-blue/15"
          >
            Contact Us
          </button>
        </div>

        {/* Mobile Navigation Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-400 hover:text-white p-1.5 focus:outline-none"
          >
            {isOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden clean-glass border-t border-white/5 absolute top-full left-0 w-full py-6 px-6 flex flex-col space-y-4 shadow-2xl"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleScrollTo(link.id)}
              className={`font-sans text-left text-sm uppercase tracking-wider py-2 transition-colors duration-200 ${
                activeSection === link.id
                  ? 'text-white font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => handleScrollTo('contact')}
            className="font-sans text-sm font-semibold text-center text-white bg-brand-blue hover:bg-blue-600 py-3 rounded-sm transition-all duration-200"
          >
            Contact Us
          </button>
        </motion.div>
      )}
    </nav>
  );
}
