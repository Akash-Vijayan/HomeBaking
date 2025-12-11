
import React, { useState, useEffect } from 'react';
import { Package, ShoppingCart, Users, LogOut, Plus, Search, Edit, Trash, Layout, Save, X, CheckCircle } from 'lucide-react';
import Button from '../components/Button';
import { Page, Product, Order, SiteContent } from '../types';
import { db } from '../server/db';

interface AdminDashboardProps {
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  products: Product[];
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout, products, orders, setOrders }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'content'>('dashboard');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [saveStatus, setSaveStatus] = useState('');

  useEffect(() => {
    // Fetch content on load
    db.content.get().then(setSiteContent);
  }, []);

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    db.orders.updateStatus(orderId, status).then(updated => setOrders(updated));
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    if (products.some(p => p.id === editingProduct.id)) {
      // Update existing
      const updatedList = products.map(p => p.id === editingProduct.id ? editingProduct : p);
      await db.products.update(updatedList);
    } else {
      // Add new
      await db.products.add(editingProduct);
    }
    
    // Refresh
    window.location.reload(); 
  };

  const handleDeleteProduct = async (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      await db.products.delete(id);
      window.location.reload();
    }
  };

  const handleSaveContent = async () => {
    if (siteContent) {
      await db.content.update(siteContent);
      setSaveStatus('Content updated successfully!');
      setTimeout(() => setSaveStatus(''), 3000);
    }
  };

  const renderSidebar = () => (
    <div className="w-64 bg-primary text-white hidden md:flex flex-col p-6 fixed h-full z-10">
      <h2 className="font-display text-2xl font-bold mb-10">HB Admin</h2>
      <nav className="space-y-2 flex-grow">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-white/10' : 'hover:bg-white/5'}`}
        >
          <Users size={20} /> Dashboard
        </button>
        <button 
          onClick={() => setActiveTab('orders')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'orders' ? 'bg-white/10' : 'hover:bg-white/5'}`}
        >
          <ShoppingCart size={20} /> Orders
        </button>
        <button 
          onClick={() => setActiveTab('products')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'products' ? 'bg-white/10' : 'hover:bg-white/5'}`}
        >
          <Package size={20} /> Products
        </button>
        <button 
          onClick={() => setActiveTab('content')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'content' ? 'bg-white/10' : 'hover:bg-white/5'}`}
        >
          <Layout size={20} /> Website Content
        </button>
      </nav>
      <button onClick={onLogout} className="flex items-center gap-2 text-white/70 hover:text-white mt-auto">
        <LogOut size={18} /> Logout
      </button>
    </div>
  );

  const renderDashboardContent = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
        <h3 className="text-mutedText text-sm font-bold uppercase mb-2">Total Revenue</h3>
        <p className="text-3xl font-display font-bold text-primary">₹{orders.reduce((acc, o) => acc + o.total, 0)}</p>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
        <h3 className="text-mutedText text-sm font-bold uppercase mb-2">Pending Orders</h3>
        <p className="text-3xl font-display font-bold text-textDark">{orders.filter(o => o.status === 'New').length}</p>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
        <h3 className="text-mutedText text-sm font-bold uppercase mb-2">Total Products</h3>
        <p className="text-3xl font-display font-bold text-textDark">{products.length}</p>
      </div>
    </div>
  );

  const renderOrders = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
      <div className="p-6 border-b border-stone-100 flex justify-between items-center">
        <h3 className="font-bold text-lg">Recent Orders</h3>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-mutedText" />
          <input type="text" placeholder="Search orders..." className="pl-9 pr-4 py-2 bg-stone-50 rounded-lg text-sm border-none focus:ring-1 focus:ring-primary" />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-mutedText uppercase text-xs">
            <tr>
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Items</th>
              <th className="px-6 py-4">Total</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {orders.map(order => (
              <tr key={order.id} className="hover:bg-stone-50/50">
                <td className="px-6 py-4 font-bold text-primary">{order.id}</td>
                <td className="px-6 py-4">{order.customerName}</td>
                <td className="px-6 py-4">{order.items.length} Items</td>
                <td className="px-6 py-4">₹{order.total}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                    order.status === 'New' ? 'bg-blue-100 text-blue-700' :
                    order.status === 'Confirmed' ? 'bg-yellow-100 text-yellow-700' :
                    order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-gray-100'
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => updateOrderStatus(order.id, 'Confirmed')}
                      className="text-primary hover:bg-primary/10 p-1 rounded" title="Confirm"
                    >
                      <CheckCircle size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const openProductModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
    } else {
      setEditingProduct({
        id: Date.now().toString(),
        name: '',
        category: 'Designer Cakes',
        variants: [{ size: '1kg', price: 1000, serves: 8 }],
        tags: [],
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800',
        prep_time_hours: 24,
        description: '',
        available: true
      });
    }
    setIsProductModalOpen(true);
  };

  const renderProducts = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
      <div className="p-6 border-b border-stone-100 flex justify-between items-center">
        <h3 className="font-bold text-lg">Product Inventory</h3>
        <Button size="sm" onClick={() => openProductModal()}>
          <Plus size={16} className="mr-2" /> Add Product
        </Button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-mutedText uppercase text-xs">
            <tr>
              <th className="px-6 py-4">Product</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Base Price</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {products.map(product => (
              <tr key={product.id} className="hover:bg-stone-50/50">
                <td className="px-6 py-4 flex items-center gap-3">
                  <img src={product.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                  <span className="font-medium">{product.name}</span>
                </td>
                <td className="px-6 py-4">{product.category}</td>
                <td className="px-6 py-4">₹{product.variants[0].price}</td>
                <td className="px-6 py-4">
                  {product.available ? 
                    <span className="text-success text-xs font-bold">In Stock</span> : 
                    <span className="text-danger text-xs font-bold">Out of Stock</span>
                  }
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-3 text-mutedText">
                    <button className="hover:text-primary" onClick={() => openProductModal(product)}><Edit size={16} /></button>
                    <button className="hover:text-danger" onClick={() => handleDeleteProduct(product.id)}><Trash size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderContentEditor = () => {
    if (!siteContent) return <p>Loading...</p>;

    return (
      <div className="space-y-8 pb-20">
        <div className="flex justify-between items-center sticky top-0 bg-stone-50 py-4 z-10">
          <h3 className="font-bold text-xl">Edit Website Content</h3>
          <div className="flex items-center gap-4">
             {saveStatus && <span className="text-success text-sm font-bold animate-fade-in">{saveStatus}</span>}
             <Button onClick={handleSaveContent}>
                <Save size={18} className="mr-2" /> Save Changes
             </Button>
          </div>
        </div>

        {/* Hero Section */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
          <h4 className="font-bold text-lg mb-6 border-b border-stone-100 pb-2">Hero Section</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-bold mb-2">Main Title</label>
              <input 
                value={siteContent.hero.title}
                onChange={(e) => setSiteContent({...siteContent, hero: {...siteContent.hero, title: e.target.value}})}
                className="w-full p-3 border rounded-lg"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-bold mb-2">Subtitle</label>
              <textarea 
                value={siteContent.hero.subtitle}
                onChange={(e) => setSiteContent({...siteContent, hero: {...siteContent.hero, subtitle: e.target.value}})}
                className="w-full p-3 border rounded-lg h-24"
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Hero Image URL</label>
              <input 
                value={siteContent.hero.image}
                onChange={(e) => setSiteContent({...siteContent, hero: {...siteContent.hero, image: e.target.value}})}
                className="w-full p-3 border rounded-lg"
              />
            </div>
             <div>
              <label className="block text-sm font-bold mb-2">CTA Button Text</label>
              <input 
                value={siteContent.hero.ctaText}
                onChange={(e) => setSiteContent({...siteContent, hero: {...siteContent.hero, ctaText: e.target.value}})}
                className="w-full p-3 border rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Marketing Sections (Best Sellers + CTA) */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
          <h4 className="font-bold text-lg mb-6 border-b border-stone-100 pb-2">Marketing Sections</h4>
          <div className="space-y-6">
             {/* Best Sellers */}
            <div className="p-4 bg-stone-50 rounded-xl">
              <h5 className="text-sm font-bold text-mutedText uppercase mb-4">Best Sellers Section</h5>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-bold mb-2">Section Badge</label>
                    <input 
                      value={siteContent.bestSellers?.badge || ''}
                      onChange={(e) => setSiteContent({...siteContent, bestSellers: {...siteContent.bestSellers, badge: e.target.value}})}
                      className="w-full p-3 border rounded-lg"
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-bold mb-2">Section Title</label>
                    <input 
                      value={siteContent.bestSellers?.title || ''}
                      onChange={(e) => setSiteContent({...siteContent, bestSellers: {...siteContent.bestSellers, title: e.target.value}})}
                      className="w-full p-3 border rounded-lg"
                    />
                 </div>
              </div>
            </div>

            {/* CTA Strip */}
            <div className="p-4 bg-stone-50 rounded-xl">
              <h5 className="text-sm font-bold text-mutedText uppercase mb-4">CTA Strip (Custom Builder)</h5>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-bold mb-2">Title</label>
                    <input 
                      value={siteContent.cta?.title || ''}
                      onChange={(e) => setSiteContent({...siteContent, cta: {...siteContent.cta, title: e.target.value}})}
                      className="w-full p-3 border rounded-lg"
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-bold mb-2">Button Text</label>
                    <input 
                      value={siteContent.cta?.buttonText || ''}
                      onChange={(e) => setSiteContent({...siteContent, cta: {...siteContent.cta, buttonText: e.target.value}})}
                      className="w-full p-3 border rounded-lg"
                    />
                 </div>
                 <div className="col-span-2">
                    <label className="block text-sm font-bold mb-2">Subtitle / Description</label>
                    <textarea 
                      value={siteContent.cta?.subtitle || ''}
                      onChange={(e) => setSiteContent({...siteContent, cta: {...siteContent.cta, subtitle: e.target.value}})}
                      className="w-full p-3 border rounded-lg h-20"
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-bold mb-2">Badge Text</label>
                    <input 
                      value={siteContent.cta?.badgeText || ''}
                      onChange={(e) => setSiteContent({...siteContent, cta: {...siteContent.cta, badgeText: e.target.value}})}
                      className="w-full p-3 border rounded-lg"
                    />
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
          <h4 className="font-bold text-lg mb-6 border-b border-stone-100 pb-2">Features (3 Items)</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {siteContent.features.map((feature, idx) => (
              <div key={idx} className="border p-4 rounded-xl bg-stone-50">
                 <h5 className="text-xs font-bold uppercase text-mutedText mb-2">Feature {idx + 1}</h5>
                 <input 
                    value={feature.title}
                    onChange={(e) => {
                      const newFeatures = [...siteContent.features];
                      newFeatures[idx].title = e.target.value;
                      setSiteContent({...siteContent, features: newFeatures});
                    }}
                    className="w-full p-2 border rounded-lg mb-2 text-sm font-bold"
                    placeholder="Title"
                 />
                 <textarea 
                    rows={3}
                    value={feature.desc}
                    onChange={(e) => {
                      const newFeatures = [...siteContent.features];
                      newFeatures[idx].desc = e.target.value;
                      setSiteContent({...siteContent, features: newFeatures});
                    }}
                    className="w-full p-2 border rounded-lg text-sm"
                    placeholder="Description"
                 />
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
           <h4 className="font-bold text-lg mb-6 border-b border-stone-100 pb-2">Contact Info</h4>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-bold mb-2">Phone</label>
                <input 
                  value={siteContent.contact.phone}
                  onChange={(e) => setSiteContent({...siteContent, contact: {...siteContent.contact, phone: e.target.value}})}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Email</label>
                <input 
                  value={siteContent.contact.email}
                  onChange={(e) => setSiteContent({...siteContent, contact: {...siteContent.contact, email: e.target.value}})}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Instagram</label>
                <input 
                  value={siteContent.contact.instagram}
                  onChange={(e) => setSiteContent({...siteContent, contact: {...siteContent.contact, instagram: e.target.value}})}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
           </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-stone-50 min-h-screen flex">
      {renderSidebar()}
      
      <div className="flex-grow md:ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
           <h1 className="font-display text-2xl font-bold text-textDark">
             {activeTab === 'dashboard' && 'Dashboard Overview'}
             {activeTab === 'orders' && 'Order Management'}
             {activeTab === 'products' && 'Product Inventory'}
             {activeTab === 'content' && 'Content Management'}
           </h1>
           <div className="md:hidden">
             <Button size="sm" onClick={onLogout}>Logout</Button>
           </div>
        </header>

        {activeTab === 'dashboard' && (
          <>
            {renderDashboardContent()}
            {renderOrders()}
          </>
        )}

        {activeTab === 'orders' && renderOrders()}
        {activeTab === 'products' && renderProducts()}
        {activeTab === 'content' && renderContentEditor()}
      </div>

      {/* Product Modal */}
      {isProductModalOpen && editingProduct && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                {products.some(p => p.id === editingProduct.id) ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button onClick={() => setIsProductModalOpen(false)}><X /></button>
            </div>
            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1">Product Name</label>
                <input 
                  required
                  value={editingProduct.name}
                  onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-bold mb-1">Category</label>
                   <input 
                    required
                    value={editingProduct.category}
                    onChange={e => setEditingProduct({...editingProduct, category: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                   />
                </div>
                 <div>
                   <label className="block text-sm font-bold mb-1">Base Price (₹)</label>
                   <input 
                    type="number"
                    required
                    value={editingProduct.variants[0].price}
                    onChange={e => {
                      const newVariants = [...editingProduct.variants];
                      newVariants[0] = { ...newVariants[0], price: parseInt(e.target.value) };
                      setEditingProduct({...editingProduct, variants: newVariants});
                    }}
                    className="w-full p-3 border rounded-lg"
                   />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Image URL</label>
                <input 
                  required
                  value={editingProduct.image}
                  onChange={e => setEditingProduct({...editingProduct, image: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Description</label>
                <textarea 
                  required
                  value={editingProduct.description}
                  onChange={e => setEditingProduct({...editingProduct, description: e.target.value})}
                  className="w-full p-3 border rounded-lg h-24"
                />
              </div>
              <div className="flex items-center gap-2">
                <input 
                  type="checkbox"
                  checked={editingProduct.available}
                  onChange={e => setEditingProduct({...editingProduct, available: e.target.checked})}
                  className="w-5 h-5 accent-primary"
                />
                <span className="font-bold">Available in Stock</span>
              </div>
              
              <div className="flex justify-end gap-3 mt-6">
                <Button type="button" variant="ghost" onClick={() => setIsProductModalOpen(false)}>Cancel</Button>
                <Button type="submit">Save Product</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
