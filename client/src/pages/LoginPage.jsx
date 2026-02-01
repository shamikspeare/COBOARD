import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useLogin from '../hooks/auth/useLogin';
import { LogIn } from 'lucide-react';

const LoginPage = () => {
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  const navigate = useNavigate();
  const { login, isPending, error } = useLogin();

  const handlesubmit = async (e) => {
    e.preventDefault();
    login(loginData, {
      onSuccess: () => navigate('/dashboard')
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 ">

        <div className="text-center mb-8">
          <div className="mx-auto bg-yellow-50 w-16 h-16 rounded-full flex items-center justify-center mb-4">
            <LogIn className="w-8 h-8 text-yellow-600" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">LOGIN</h1>
          <p className="text-gray-500 text-md">Welcome back! Please enter your details to login</p>
        </div>

        <form onSubmit={handlesubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-100 outline-none transition-all bg-gray-50 focus:bg-white"
              placeholder="name@example.com"
              value={loginData.email}
              onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-100 outline-none transition-all bg-gray-50 focus:bg-white"
              placeholder="••••••••"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              required
            />
          </div>

          {error && (
            <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded border border-red-100">
              {error.message || "An error occurred during login."}
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3.5 px-4 rounded-xl shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95 duration-200"
          >
            {isPending ? 'Logging in...' : 'Login'}
          </button>

          <div className="text-center mt-4">
            <p className="text-sm text-gray-500">
              Don't have an account?{' '}
              <Link to="/signup" className="font-semibold text-yellow-600 hover:text-yellow-700 transition-colors">
                Sign up
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LoginPage
