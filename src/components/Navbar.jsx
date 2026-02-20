import React from 'react';
import { motion } from 'framer-motion';
import { Car, ShoppingBag, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed w-full z-50 top-0 left-0 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto glass-panel px-6 py-3 flex justify-between items-center backdrop-blur-md bg-opacity-80 border-opacity-20 border-white">
        <div className="flex items-center gap-2">
          <Car className="text-neon-green" size={32} />
          <span className="text-2xl font-bold tracking-tighter text-white">AUTO<span className="text-neon-green">VERSE</span></span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['Showroom', 'New Arrivals', 'Services', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-') === 'new-arrivals' ? 'showroom' : item.toLowerCase()}`} 
              className="text-sm font-medium hover:text-neon-green transition-colors uppercase tracking-wider relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-green transition-all group-hover:w-full"></span>
            </a>
          ))}
          <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-all border border-transparent hover:border-white/20">
            <ShoppingBag size={18} />
            <span className="text-sm font-bold">Cart (0)</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 left-0 w-full px-6 md:hidden"
        >
          <div className="glass-panel p-6 flex flex-col gap-4 border border-white/10">
            {['Showroom', 'New Arrivals', 'Services', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-') === 'new-arrivals' ? 'showroom' : item.toLowerCase()}`}
                className="text-lg font-bold text-center py-2 border-b border-white/5 hover:text-neon-green transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
