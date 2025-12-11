
import React, { useState, useEffect } from 'react';
import Login from '../pages/Login';
import AdminDashboard from '../pages/AdminDashboard';
import { db } from '../server/db';
import { Product, Order } from '../types';

const AdminApp: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Check if previously logged in (simplified session)
    const session = sessionStorage.getItem('hb_admin_session');
    if (session) setIsAuthenticated(true);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      const fetchData = async () => {
        const [o, p] = await Promise.all([db.orders.getAll(), db.products.getAll()]);
        setOrders(o);
        setProducts(p);
      };
      fetchData();
    }
  }, [isAuthenticated]);

  const handleLogin = () => {
    sessionStorage.setItem('hb_admin_session', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('hb_admin_session');
    setIsAuthenticated(false);
    window.location.hash = ''; // Return to client site on logout
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <AdminDashboard 
      onLogout={handleLogout} 
      products={products} 
      orders={orders} 
      setOrders={setOrders} 
      onNavigate={() => {}} 
    />
  );
};

export default AdminApp;
