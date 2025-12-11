
import React, { useState } from 'react';
import { Search, Heart, ShoppingBag } from 'lucide-react';
import Button from '../components/Button';
import { Page, Product } from '../types';

interface MenuProps {
  onProductSelect: (id: string) => void;
  onNavigate: (page: Page) => void;
  products: Product[];
}

const Menu: React.FC<MenuProps> = ({ onProductSelect, onNavigate, products }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-stone-50 min-h-screen pb-32 pt-8 md:pt-12">
      <div className="container mx-auto px-4 md:px-12 mb-10 md:mb-16 text-center animate-fade-in-up">
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-textDark mb-4 md:mb-6">Our Menu</h1>
        <p className="text-mutedText text-base md:text-xl max-w-3xl mx-auto leading-relaxed px-2">
          Explore our wide range of handcrafted delights, from classic favorites to exotic creations.
        </p>
      </div>

      {/* Sticky Filters */}
      <div className="sticky top-[72px] md:top-[88px] z-40 glass-panel border-y border-stone-200 shadow-md mb-10 md:mb-16">
        <div className="container mx-auto px-4 md:px-12 py-4 md:py-5">
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 justify-between items-center">
            {/* Search */}
            <div className="relative w-full md:w-[450px]">
              <Search className="absolute left-4 md:left-5 top-1/2 -translate-y-1/2 text-mutedText" size={20} />
              <input 
                type="text" 
                placeholder="Search cakes, flavors..." 
                className="w-full pl-12 pr-4 py-3 md:pl-14 md:pr-6 md:py-4 rounded-full border border-stone-200 focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white/70 text-base transition-all hover:bg-white shadow-inner"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            {/* Categories */}
            <div className="flex gap-2 md:gap-4 overflow-x-auto w-full md:w-auto no-scrollbar pb-1 md:pb-0 scroll-smooth px-1">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-base font-medium whitespace-nowrap transition-all duration-300 flex-shrink-0 ${
                    selectedCategory === cat 
                      ? 'bg-primary text-white shadow-lg transform scale-105' 
                      : 'bg-white border border-stone-200 text-mutedText hover:bg-stone-50 hover:text-primary hover:border-primary/30'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-4 md:px-12">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 md:py-32 animate-fade-in">
            <div className="bg-white w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8 text-mutedText shadow-sm border border-stone-100">
              <Search size={32} className="md:w-10 md:h-10" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-textDark mb-2 md:mb-3">No cakes found</h3>
            <p className="text-base md:text-lg text-mutedText">Try adjusting your search or filters.</p>
            <button 
              onClick={() => {setSearchTerm(''); setSelectedCategory('All');}}
              className="mt-6 md:mt-8 text-primary text-base font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-10">
            {filteredProducts.map((product, idx) => (
              <div 
                key={product.id}
                className={`group bg-white rounded-[2rem] overflow-hidden shadow-card hover:shadow-floating transition-all duration-500 flex flex-col h-full animate-fade-in-up border border-stone-100 hover:border-primary/20`}
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div 
                  className="relative aspect-square overflow-hidden cursor-pointer bg-stone-100"
                  onClick={() => onProductSelect(product.id)}
                >
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {!product.available && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center z-10">
                      <span className="bg-stone-800 text-white px-5 py-2 rounded-full text-sm font-bold uppercase tracking-wide shadow-lg">Sold Out</span>
                    </div>
                  )}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0 hidden md:block">
                     <button className="bg-white p-3 rounded-full shadow-md text-textDark hover:text-red-500 transition-colors">
                       <Heart size={20} />
                     </button>
                  </div>
                </div>
                
                <div className="p-5 md:p-6 flex flex-col flex-grow">
                  <div className="mb-4">
                    <h3 
                      className="font-display font-bold text-xl md:text-2xl text-textDark cursor-pointer hover:text-primary transition-colors leading-tight mb-2"
                      onClick={() => onProductSelect(product.id)}
                    >
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 bg-stone-100 text-stone-600 rounded-lg text-[10px] md:text-xs font-bold uppercase tracking-widest">{product.category}</span>
                    </div>
                  </div>
                  
                  <p className="text-mutedText text-sm md:text-base line-clamp-2 mb-6 flex-grow opacity-90 leading-relaxed">{product.description}</p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 md:pt-5 border-t border-stone-50">
                    <span className="font-bold text-lg md:text-xl text-textDark">₹{product.variants[0].price}</span>
                    <Button 
                      size="md" 
                      className="rounded-xl px-4 py-2 md:px-5 md:py-2.5 text-sm flex items-center gap-2 group-hover:bg-primary group-hover:text-white transition-colors shadow-none hover:shadow-lg"
                      onClick={() => onProductSelect(product.id)}
                    >
                      <ShoppingBag size={16} />
                      Order
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
