
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Home from '../pages/Home';
import Menu from '../pages/Menu';
import ProductDetail from '../pages/ProductDetail';
import Builder from '../pages/Builder';
import Cart from '../pages/Cart';
import Gallery from '../pages/Gallery';
import { Product, CartItem, SiteContent } from '../types';
import { db } from '../server/db';

const ClientApp: React.FC = () => {
  const [currentView, setCurrentView] = useState('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const [prodData, contentData] = await Promise.all([
        db.products.getAll(),
        db.content.get()
      ]);
      setProducts(prodData);
      setSiteContent(contentData);
    };
    loadData();
  }, []);

  const addToCart = (item: CartItem) => {
    setCart([...cart, item]);
    alert("Added to inquiry cart!");
  };

  const navigate = (view: string, id?: string) => {
    if (id) setSelectedProductId(id);
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home onNavigate={navigate} onProductSelect={(id) => navigate('product', id)} products={products} content={siteContent} />;
      case 'menu':
        return <Menu onNavigate={navigate} onProductSelect={(id) => navigate('product', id)} products={products} />;
      case 'product':
        const product = products.find(p => p.id === selectedProductId);
        return product ? (
          <ProductDetail product={product} onAddToCart={addToCart} onNavigate={navigate} />
        ) : <Menu onNavigate={navigate} onProductSelect={(id) => navigate('product', id)} products={products} />;
      case 'builder':
        return <Builder onNavigate={navigate} />;
      case 'cart':
        return <Cart items={cart} onRemove={(id) => setCart(cart.filter(i => i.id !== id))} onClear={() => setCart([])} onNavigate={navigate} />;
      case 'gallery':
        return <Gallery images={siteContent?.galleryImages || []} />;
      default:
        return <Home onNavigate={navigate} onProductSelect={(id) => navigate('product', id)} products={products} content={siteContent} />;
    }
  };

  if (!siteContent) return <div className="min-h-screen flex items-center justify-center bg-cream"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>;

  return (
    <div className="min-h-screen flex flex-col font-sans bg-cream text-textDark">
      <Header onNavigate={navigate} currentView={currentView} cartCount={cart.length} />
      <main className="flex-grow">
        {renderView()}
      </main>
      <footer className="bg-textDark text-white py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-display font-bold text-xl mb-4">Home Baking</h3>
            <p className="text-stone-300 text-sm">Crafting memories with sugar, spice, and everything nice.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="text-stone-300 text-sm">{siteContent.contact.phone}</p>
            <p className="text-stone-300 text-sm">{siteContent.contact.email}</p>
            <p className="text-stone-300 text-sm">{siteContent.contact.instagram}</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Links</h4>
            <ul className="text-sm text-stone-300 space-y-2">
              <li><button onClick={() => navigate('menu')} className="hover:text-primary">Menu</button></li>
              <li><button onClick={() => navigate('gallery')} className="hover:text-primary">Gallery</button></li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-12 pt-8 border-t border-stone-800 text-xs text-stone-600">
           <a href="#/admin" className="hover:text-stone-400">Admin Login</a>
        </div>
      </footer>
    </div>
  );
};

export default ClientApp;
