import React, { useState } from 'react';
import useSignup from '../hooks/Auth/useSignup';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';

const SignupPage = () => {
  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const navigate = useNavigate();
  const { signup, isPending, error } = useSignup();

  const emailParam = encodeURIComponent(signupData.email);

  const handlesubmit = async (e) => {
    e.preventDefault();
    signup(signupData, {
      onSuccess: () => navigate(`/verify-email?email=${emailParam}`)
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-200 font-sans">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 border border-gray-100">

        <div className="text-center mb-8">
          <div className="mx-auto bg-yellow-50 w-16 h-16 rounded-full flex items-center justify-center mb-4">
            <UserPlus className="w-8 h-8 text-yellow-600" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Create an Account</h1>
          <p className="text-gray-500 text-sm">Sign up to get started with your journey</p>
        </div>

        <form onSubmit={handlesubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-100 outline-none transition-all bg-gray-50 focus:bg-white"
              placeholder="Enter your username"
              value={signupData.name}
              onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-100 outline-none transition-all bg-gray-50 focus:bg-white"
              placeholder="name@example.com"
              value={signupData.email}
              onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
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
              value={signupData.password}
              onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
              required
            />
          </div>

          {error && (
            <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded border border-red-100">
              {error.message || "An error occurred during signup."}
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3.5 px-4 rounded-xl shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95 duration-200"
          >
            {isPending ? 'Creating Account...' : 'Sign Up'}
          </button>

          <div className="text-center mt-4">
            <p className="text-sm text-gray-500">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-yellow-600 hover:text-yellow-700 transition-colors">
                Log in
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default SignupPage
