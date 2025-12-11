
import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Cake } from 'lucide-react';

interface HeaderProps {
  onNavigate: (view: string) => void;
  currentView: string;
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentView, cartCount }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', view: 'home' },
    { label: 'Menu', view: 'menu' },
    { label: 'Custom Builder', view: 'builder' },
    { label: 'Gallery', view: 'gallery' },
  ];

  const handleNav = (view: string) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'glass-panel py-3 md:py-4 shadow-md' 
          : 'bg-transparent py-4 md:py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 md:gap-4 cursor-pointer group" 
          onClick={() => handleNav('home')}
        >
          <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-xl md:rounded-2xl flex items-center justify-center text-white shadow-glow transition-transform duration-300 group-hover:rotate-12">
            <Cake size={20} className="md:w-6 md:h-6" />
          </div>
          <span className="font-display font-bold text-2xl md:text-3xl tracking-tight text-textDark">
            Home<span className="text-primary">Baking</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center bg-white/60 backdrop-blur-xl px-8 py-3 rounded-full border border-white/60 shadow-sm">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => handleNav(item.view)}
              className={`text-base font-medium px-6 py-2.5 rounded-full transition-all duration-300 ${
                currentView === item.view 
                  ? 'bg-primary text-white shadow-lg transform scale-105' 
                  : 'text-mutedText hover:text-primary hover:bg-white/50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <button 
            onClick={() => handleNav('cart')}
            className="relative p-2.5 md:p-3 rounded-full bg-white/50 hover:bg-white text-textDark hover:text-primary transition-all shadow-sm border border-transparent hover:border-primary/10"
          >
            <ShoppingBag size={20} className="md:w-6 md:h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 md:w-6 md:h-6 bg-primary text-white text-[10px] md:text-xs font-bold rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            className="md:hidden p-2 text-textDark" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b border-stone-100 shadow-xl animate-fade-in z-50 h-screen">
          <div className="flex flex-col p-6 gap-4">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => handleNav(item.view)}
                className={`text-left px-6 py-4 rounded-2xl font-bold text-xl transition-colors ${
                  currentView === item.view 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-textDark hover:bg-stone-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="mt-8 pt-8 border-t border-stone-100 text-center text-sm text-mutedText">
              <p>Made with love 🍰</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
