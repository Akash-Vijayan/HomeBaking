import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Cake, User } from 'lucide-react';
import { Page } from '../types';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, cartCount }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', page: Page.HOME },
    { label: 'Menu', page: Page.MENU },
    { label: 'Builder', page: Page.BUILDER },
    { label: 'Gallery', page: Page.GALLERY },
  ];

  const handleNav = (page: Page) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'glass-panel py-3 shadow-sm' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => handleNav(Page.HOME)}
        >
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-glow transition-transform duration-300 group-hover:rotate-12">
            <Cake size={20} />
          </div>
          <span className={`font-display font-bold text-2xl tracking-tight transition-colors ${scrolled ? 'text-textDark' : 'text-textDark'}`}>
            Home<span className="text-primary">Baking</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center bg-white/50 backdrop-blur-md px-6 py-2 rounded-full border border-white/60 shadow-sm">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNav(item.page)}
              className={`text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 ${
                currentPage === item.page 
                  ? 'bg-primary text-white shadow-md' 
                  : 'text-mutedText hover:text-primary hover:bg-white/50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button 
             onClick={() => handleNav(Page.LOGIN)}
             className="hidden md:flex p-2.5 rounded-full text-mutedText hover:text-primary hover:bg-primary/5 transition-colors"
          >
            <User size={20} />
          </button>

          <button 
            onClick={() => handleNav(Page.CART)}
            className="relative p-2.5 rounded-full text-textDark hover:text-primary hover:bg-primary/5 transition-colors"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          <button 
            className="md:hidden p-2 text-textDark"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b border-stone-100 shadow-xl animate-fade-in z-50">
          <div className="flex flex-col p-6 gap-3">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNav(item.page)}
                className={`text-left px-4 py-3 rounded-xl font-medium text-lg transition-colors ${
                  currentPage === item.page 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-textDark hover:bg-stone-50'
                }`}
              >
                {item.label}
              </button>
            ))}
             <button
                onClick={() => handleNav(Page.LOGIN)}
                className="text-left px-4 py-3 rounded-xl font-medium text-lg text-textDark hover:bg-stone-50 flex items-center gap-2"
              >
                <User size={18} /> Admin Login
              </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;