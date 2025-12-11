
import React from 'react';
import { Trash2, MessageCircle, ArrowLeft } from 'lucide-react';
import Button from '../components/Button';
import { Page, CartItem } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface CartProps {
  items: CartItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onNavigate: (page: Page) => void;
}

const Cart: React.FC<CartProps> = ({ items, onRemove, onClear, onNavigate }) => {
  const total = items.reduce((sum, item) => sum + (item.variant.price * item.quantity), 0);

  const handleCheckout = () => {
    if (items.length === 0) return;

    let message = "*Hi! I'd like to place an order:*\n\n";
    items.forEach((item, idx) => {
      message += `${idx + 1}. *${item.productName}*\n`;
      message += `   Size: ${item.variant.size}\n`;
      message += `   Qty: ${item.quantity}\n`;
      if (item.notes) message += `   Notes: ${item.notes}\n`;
      message += `   Price: ₹${item.variant.price * item.quantity}\n\n`;
    });
    message += `*Total Estimate: ₹${total}*\n\n`;
    message += "Please confirm availability and delivery slots.";

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-stone-50 min-h-screen py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-12 max-w-7xl">
        <div className="flex items-center justify-between mb-8 md:mb-10">
           <h1 className="font-display text-3xl md:text-4xl font-bold text-textDark">Your Inquiry Cart</h1>
           {items.length > 0 && (
             <button onClick={onClear} className="text-sm text-danger hover:underline font-medium">Clear Cart</button>
           )}
        </div>

        {items.length === 0 ? (
          <div className="text-center bg-white rounded-[2rem] p-10 md:p-16 shadow-sm border border-stone-100 max-w-2xl mx-auto">
            <div className="bg-stone-50 w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-stone-300">
               <MessageCircle size={32} className="md:w-10 md:h-10" />
            </div>
            <h3 className="text-xl md:text-2xl text-textDark font-bold mb-3">Your cart is empty</h3>
            <p className="text-mutedText mb-8 text-base md:text-lg">Looks like you haven't added any delicious cakes yet.</p>
            <Button onClick={() => onNavigate(Page.MENU)} size="lg" className="shadow-lg">Browse Menu</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4 md:space-y-6">
              {items.map((item) => (
                <div key={item.id} className="bg-white p-4 md:p-5 rounded-2xl shadow-sm border border-stone-100 flex gap-4 md:gap-6 hover:shadow-md transition-shadow">
                  <div className="w-24 h-24 md:w-28 md:h-28 bg-stone-100 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.productName} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-base md:text-lg text-textDark leading-tight mr-2">{item.productName}</h4>
                      <span className="font-bold text-base md:text-lg text-primary whitespace-nowrap">₹{item.variant.price * item.quantity}</span>
                    </div>
                    <p className="text-sm text-mutedText mb-2">{item.variant.size} • Qty {item.quantity}</p>
                    {item.notes && (
                      <p className="text-xs text-stone-600 bg-stone-50 p-2 md:p-3 rounded-lg mb-2 border border-stone-100 italic line-clamp-2">
                        "{item.notes}"
                      </p>
                    )}
                    <div className="mt-auto pt-2">
                       <button 
                        onClick={() => onRemove(item.id)}
                        className="text-danger text-xs font-bold flex items-center hover:bg-red-50 w-fit px-2 py-1 rounded transition-colors"
                      >
                        <Trash2 size={14} className="mr-1.5" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <div className="pt-4 md:pt-6">
                <button 
                  onClick={() => onNavigate(Page.MENU)}
                  className="flex items-center text-mutedText hover:text-primary transition-colors font-medium text-sm"
                >
                  <ArrowLeft size={16} className="mr-2" /> Continue Shopping
                </button>
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 md:p-8 rounded-3xl shadow-card border border-stone-100 sticky top-28">
                <h3 className="font-bold text-xl mb-6 text-textDark">Order Summary</h3>
                <div className="flex justify-between mb-4 pb-4 border-b border-stone-100">
                  <span className="text-mutedText">Subtotal (Approx)</span>
                  <span className="font-bold text-2xl text-textDark">₹{total}</span>
                </div>
                
                <div className="mb-8 space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-stone-50 rounded-xl text-xs text-mutedText leading-relaxed">
                     <InfoIcon size={16} className="text-primary flex-shrink-0 mt-0.5" />
                     <p>Final price may vary based on delivery location and complex customizations. We will confirm the total via WhatsApp.</p>
                  </div>
                </div>

                <Button fullWidth onClick={handleCheckout} size="lg" className="shadow-glow py-4 text-base">
                  <MessageCircle size={20} className="mr-2" /> Send to WhatsApp
                </Button>
                <p className="text-center text-xs text-stone-400 mt-4">No payment required yet.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper Icon
const InfoIcon = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

export default Cart;
