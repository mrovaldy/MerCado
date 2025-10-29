import { Outlet } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeaderGeneral from '../components/HeaderGeneral';

export default function LayoutPublico() {
  const [mostrarHeader, setMostrarHeader] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollRef = useRef(window.scrollY);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrolled(currentScroll > 10);

      if (currentScroll <= 0) {
        setMostrarHeader(true);
      } else if (currentScroll > lastScrollRef.current) {
        setMostrarHeader(false);
      } else {
        setMostrarHeader(true);
      }
      lastScrollRef.current = currentScroll;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header con efecto glass moderno */}
      <motion.header
        initial={{ y: 0 }}
        animate={{ 
          y: mostrarHeader ? 0 : -100,
          opacity: mostrarHeader ? 1 : 0
        }}
        transition={{ 
          type: 'spring',
          damping: 20,
          stiffness: 300
        }}
        className={`fixed top-0 left-0 w-full z-50`}
      >
        <div className="absolute inset-0 bg-violet-100/60 backdrop-blur-xl border-b border-violet-300/30" />

         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-1 z-10">

          <HeaderGeneral />
        </div>
      </motion.header>

      {/* Contenido principal */}
      <main className="pt-20 pb-8 px-4 sm:px-6 md:px-8">
        <Outlet />
      </main>

    </div>
  );
}