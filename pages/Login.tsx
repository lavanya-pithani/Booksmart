
import React, { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';

const Login: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const { addToast } = useToast();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (isLogin) {
      const user = await login(email, password);
      if (user) {
        addToast('Login successful!', 'success');
        navigate('/');
      } else {
        addToast('Invalid credentials.', 'error');
      }
    } else {
      const newUser = await register(name, email, password);
      if (newUser) {
        addToast('Registration successful!', 'success');
        navigate('/');
      } else {
        addToast('User with this email already exists.', 'error');
      }
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-10rem)]">
      <div className="w-full max-w-md bg-secondary p-8 rounded-lg shadow-2xl">
        <div className="flex border-b border-accent mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 text-lg font-semibold transition-colors ${isLogin ? 'text-highlight border-b-2 border-highlight' : 'text-text_secondary'}`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 text-lg font-semibold transition-colors ${!isLogin ? 'text-highlight border-b-2 border-highlight' : 'text-text_secondary'}`}
          >
            Register
          </button>
        </div>

        <h2 className="text-2xl font-bold text-center text-white mb-6">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-text_secondary">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block w-full px-3 py-2 bg-accent border border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm"
              />
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-text_secondary">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-accent border border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-text_secondary">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-accent border border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-highlight focus:border-highlight sm:text-sm"
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-bold text-primary bg-highlight transition-all filter hover:brightness-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-highlight disabled:bg-gray-500"
            >
              {loading ? 'Processing...' : (isLogin ? 'Sign in' : 'Register')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;