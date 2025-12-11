
import React, { useState } from 'react';
import Button from '../components/Button';
import { Lock } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-100 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full border border-stone-200">
        <div className="text-center mb-8">
           <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
             <Lock size={32} />
           </div>
           <h2 className="font-display text-2xl font-bold text-textDark">Admin Portal</h2>
           <p className="text-mutedText">Secure access for staff only.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-textDark mb-2">Email Address</label>
            <input 
              type="email" 
              className="w-full p-3 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 bg-stone-50"
              placeholder="admin@homebaking.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-textDark mb-2">Password</label>
            <input 
              type="password" 
              className="w-full p-3 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 bg-stone-50"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <Button fullWidth type="submit" disabled={loading} className="py-3">
            {loading ? 'Verifying...' : 'Login to Dashboard'}
          </Button>
        </form>
        <div className="mt-6 text-center">
           <a href="#" className="text-sm text-mutedText hover:text-primary">← Back to Website</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
