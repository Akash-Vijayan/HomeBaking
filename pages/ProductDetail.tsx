
import React, { useState } from 'react';
import { ArrowLeft, Clock, Info, Check, Share2, Plus, Minus, Star } from 'lucide-react';
import Button from '../components/Button';
import { Product, CartItem, Page } from '../types';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (item: CartItem) => void;
  onNavigate: (page: Page) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onAddToCart, onNavigate }) => {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [activeTab, setActiveTab] = useState<'desc' | 'care'>('desc');

  const selectedVariant = product.variants[selectedVariantIdx];

  const handleAddToCart = () => {
    const item: CartItem = {
      id: Date.now().toString(),
      productId: product.id,
      productName: product.name,
      variant: selectedVariant,
      quantity: quantity,
      notes: notes,
      image: product.image
    };
    onAddToCart(item);
    onNavigate(Page.CART);
  };

  return (
    <div className="bg-cream min-h-screen py-8 md:py-20 animate-fade-in">
      <div className="container mx-auto px-4 md:px-12 max-w-7xl">
        <button 
          onClick={() => onNavigate(Page.MENU)}
          className="flex items-center text-mutedText hover:text-primary mb-6 md:mb-10 transition-colors font-bold group text-sm md:text-base"
        >
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Menu
        </button>

        <div className="bg-white rounded-[2rem] md:rounded-[3rem] shadow-card overflow-hidden border border-stone-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image Side */}
            <div className="relative h-[350px] md:h-[500px] lg:h-auto lg:min-h-[600px] bg-stone-100 overflow-hidden group">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute top-4 right-4 md:top-8 md:right-8 z-10">
                 <button className="bg-white/80 backdrop-blur-md p-3 md:p-4 rounded-full text-textDark hover:text-primary shadow-lg transition-all hover:scale-110">
                   <Share2 size={20} className="md:w-6 md:h-6" />
                 </button>
              </div>
            </div>

            {/* Details Side */}
            <div className="p-6 md:p-16 lg:p-20 flex flex-col justify-center bg-white">
              <div className="mb-8 md:mb-10">
                <div className="flex flex-wrap items-center gap-2 md:gap-4 mb-4 md:mb-6">
                  <span className="px-3 py-1 md:px-4 md:py-1.5 bg-primary/10 text-primary text-xs md:text-sm font-bold uppercase tracking-widest rounded-full">{product.category}</span>
                  {product.tags.includes('bestseller') && (
                    <span className="px-3 py-1 md:px-4 md:py-1.5 bg-yellow-100 text-yellow-700 text-xs md:text-sm font-bold uppercase tracking-widest rounded-full flex items-center gap-1.5">
                      <Star size={12} fill="currentColor" /> Bestseller
                    </span>
                  )}
                </div>
                <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-textDark mb-6 md:mb-8 leading-[1.1]">{product.name}</h1>
                
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 text-sm md:text-lg text-mutedText border-b border-stone-100 pb-6 md:pb-10 mb-6 md:mb-10">
                  <div className="flex items-center gap-3">
                    <Clock size={20} className="text-primary md:w-[22px]" />
                    <span className="font-medium">{product.prep_time_hours}h Prep Time</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check size={20} className="text-primary md:w-[22px]" />
                    <span className="font-medium">Vegetarian / Eggless</span>
                  </div>
                </div>
                
                {/* Tabs */}
                <div className="flex gap-6 md:gap-10 mb-6 md:mb-8 border-b border-stone-100 overflow-x-auto no-scrollbar">
                   <button 
                     onClick={() => setActiveTab('desc')}
                     className={`pb-3 md:pb-4 text-sm md:text-lg font-bold transition-colors relative tracking-wide uppercase whitespace-nowrap ${activeTab === 'desc' ? 'text-primary' : 'text-mutedText hover:text-textDark'}`}
                   >
                     Description
                     {activeTab === 'desc' && <span className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-t-full"></span>}
                   </button>
                   <button 
                     onClick={() => setActiveTab('care')}
                     className={`pb-3 md:pb-4 text-sm md:text-lg font-bold transition-colors relative tracking-wide uppercase whitespace-nowrap ${activeTab === 'care' ? 'text-primary' : 'text-mutedText hover:text-textDark'}`}
                   >
                     Care Instructions
                     {activeTab === 'care' && <span className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-t-full"></span>}
                   </button>
                </div>

                <div className="min-h-[100px] mb-8 md:mb-10 text-mutedText leading-relaxed text-base md:text-lg">
                  {activeTab === 'desc' ? (
                     <p>{product.description}</p>
                  ) : (
                     <ul className="space-y-3 text-sm md:text-base">
                       <li className="flex items-start gap-3"><div className="w-2 h-2 rounded-full bg-primary mt-2"></div> Keep refrigerated below 5°C.</li>
                       <li className="flex items-start gap-3"><div className="w-2 h-2 rounded-full bg-primary mt-2"></div> Consume within 3 days for maximum freshness.</li>
                       <li className="flex items-start gap-3"><div className="w-2 h-2 rounded-full bg-primary mt-2"></div> Take out 30 mins before serving for best taste.</li>
                     </ul>
                  )}
                </div>

                {/* Variant Selector */}
                <div className="mb-8 md:mb-10 p-5 md:p-6 bg-stone-50 rounded-2xl md:rounded-3xl border border-stone-100">
                  <label className="text-xs md:text-sm font-bold text-mutedText uppercase tracking-widest mb-3 md:mb-4 block">Select Size</label>
                  <div className="flex flex-wrap gap-3 md:gap-4">
                    {product.variants.map((variant, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedVariantIdx(idx)}
                        className={`flex-1 min-w-[45%] md:min-w-[120px] py-3 px-4 md:py-4 md:px-6 rounded-xl md:rounded-2xl border-2 transition-all flex flex-col items-center justify-center ${
                          selectedVariantIdx === idx 
                            ? 'border-primary bg-white shadow-lg ring-1 ring-primary/20' 
                            : 'border-transparent bg-white text-mutedText hover:bg-stone-100 hover:shadow-sm'
                        }`}
                      >
                        <span className={`font-bold text-lg md:text-xl ${selectedVariantIdx === idx ? 'text-primary' : 'text-textDark'}`}>
                          {variant.size}
                        </span>
                        <span className="text-xs md:text-sm text-mutedText mt-1 font-medium">₹{variant.price}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div className="mb-8 md:mb-10">
                  <label className="text-sm md:text-base font-bold text-textDark mb-3 md:mb-4 block flex justify-between">
                    Message on Cake <span className="text-mutedText font-normal text-[10px] md:text-xs bg-stone-100 px-2 py-1 md:px-3 rounded-full uppercase tracking-wider">Optional</span>
                  </label>
                  <input
                    type="text"
                    className="w-full border border-stone-200 rounded-xl md:rounded-2xl p-4 md:p-5 text-sm md:text-base focus:ring-2 focus:ring-primary/20 focus:outline-none transition-shadow hover:border-stone-300"
                    placeholder="e.g. Happy Birthday Mom!"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-4 md:gap-6">
                  <div className="flex items-center justify-between bg-stone-50 p-3 md:p-4 rounded-2xl md:rounded-3xl border border-stone-100">
                     <div className="flex items-center gap-4 px-2 md:px-4">
                        <button 
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-stone-100 transition-colors border border-stone-200"
                        >
                          <Minus size={18} className="md:w-5 md:h-5" />
                        </button>
                        <span className="font-bold text-xl md:text-2xl w-6 md:w-8 text-center">{quantity}</span>
                        <button 
                          onClick={() => setQuantity(Math.min(10, quantity + 1))}
                          className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-stone-100 transition-colors border border-stone-200"
                        >
                          <Plus size={18} className="md:w-5 md:h-5" />
                        </button>
                     </div>
                     <div className="pr-4 md:pr-8 font-bold text-2xl md:text-3xl text-textDark">
                        ₹{selectedVariant.price * quantity}
                     </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 mt-2">
                    <Button 
                      onClick={handleAddToCart} 
                      size="lg" 
                      className="w-full shadow-xl shadow-primary/20 py-4 md:py-5 text-base md:text-lg rounded-2xl"
                    >
                      Add to Inquiry Cart
                    </Button>
                    <Button 
                      variant="secondary"
                      onClick={() => onNavigate(Page.BUILDER)}
                      size="lg"
                      className="w-full border border-primary/20 text-primary bg-primary/5 hover:bg-primary/10 py-4 md:py-5 text-base md:text-lg rounded-2xl"
                    >
                      Customize Further
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
