import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar({ scrollProgress = 1 }: { scrollProgress?: number }) {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Problem', href: '#problem' },
    { name: 'Solution', href: '#solution' },
    { name: 'Agents', href: '#agents' },
  ];

  // Navbar starts appearing after some scroll
  const navbarOpacity = Math.min(1, Math.max(0, (scrollProgress - 0.2) * 2));
  const navbarY = -20 * (1 - navbarOpacity);

  return (
    <motion.nav 
      style={{ 
        opacity: navbarOpacity,
        y: navbarY,
        pointerEvents: navbarOpacity > 0.5 ? 'auto' : 'none'
      }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center">
          <span className="font-serif font-semibold text-4xl tracking-tight text-brand">safiyr<sup className="text-sm font-sans ml-0.5">TM</sup></span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6 text-sm font-medium text-brand/70">
            {links.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-brand transition-colors">
                {link.name}
              </a>
            ))}
          </div>
          <a
            href="https://calendar.google.com/calendar/appointments/schedules/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-brand-light transition-colors"
          >
            Book a demo
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-20 left-0 right-0 bg-white border-b border-gray-100 p-6 flex flex-col gap-4 shadow-lg"
        >
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-brand/90"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://calendar.google.com/calendar/appointments/schedules/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand text-white px-5 py-3 rounded-xl text-center font-medium mt-4"
          >
            Book a demo
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}
