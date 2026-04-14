import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { twMerge } from 'tailwind-merge';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={twMerge(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        isScrolled ? "glass py-4 shadow-xl" : "bg-transparent py-8"
      )}
    >
      <div className="container mx-auto px-6 max-w-6xl h-12 flex items-center justify-between">
        <Link to="/" className="text-2xl tracking-tight font-bold text-white">
          HOOWNS<span className="text-brand">.</span>
        </Link>
        <nav className="hidden md:flex gap-8 text-sm tracking-wide font-medium">
          <Link to="/" className="transition-colors text-white/70 hover:text-white">Home</Link>
          <Link to="/about" className="transition-colors text-white/70 hover:text-white">About</Link>
          <Link to="/services" className="transition-colors text-white/70 hover:text-white">Services</Link>
          <Link to="/portfolio" className="transition-colors text-white/70 hover:text-white">Portfolio</Link>
          <Link to="/contact" className="transition-colors text-white/70 hover:text-white">Contact</Link>
        </nav>
      </div>
    </motion.header>
  );
}
