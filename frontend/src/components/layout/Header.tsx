import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { twMerge } from 'tailwind-merge';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
];

export default function Header() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'services', 'portfolio', 'contact'];
      let current = 'home';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 200) {
          current = section;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-6 inset-x-0 z-50 flex justify-center px-4"
    >
      <div className={twMerge(
        "flex items-center justify-between px-6 py-3 transition-all duration-500 rounded-full w-full max-w-5xl",
        isScrolled ? "glass-pill" : "bg-transparent"
      )}>
        <a href="#home" className="text-xl tracking-tight font-bold text-white flex items-center gap-1">
          HOOWNS<span className="text-brand">.</span>
        </a>
        
        <nav className="hidden md:flex items-center gap-1 bg-white/5 rounded-full px-2 py-1 border border-white/5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={twMerge(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                activeSection === link.href.substring(1)
                  ? "bg-brand text-white shadow-[0_0_15px_var(--color-brand-glow)]"
                  : "text-text-secondary hover:text-white hover:bg-white/10"
              )}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <a 
          href="#contact"
          className="bg-white text-black px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-brand hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_var(--color-brand-glow)]"
        >
          Contact Us
        </a>
      </div>
    </motion.header>
  );
}
