import React, { useEffect } from 'react';
import useAuth from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import LogoutButton from '../components/LogoutButton';
import { User, Plus, LayoutGrid } from 'lucide-react';

const Dashboard = () => {

  const navigate = useNavigate();
  const { data: authUser, isLoading } = useAuth();

  const handleProfileClick = () => {
    navigate('/profile');
  } 

  // Redirect if not authenticated
  useEffect(() => {
    if (isLoading) return;
    if (!authUser) navigate('/signup');
  }, [authUser, isLoading, navigate]);

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <div className="animate-pulse flex flex-col items-center">
        <div className="h-4 w-4 bg-gray-400 rounded-full mb-2"></div>
        <p className="text-gray-500 font-medium">Loading dashboard...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-200 font-sans relative">

      {/* Top Task Bar */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md z-10 px-6 flex items-center justify-between shadow-sm border-b border-gray-200/50">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-yellow-400 rounded-lg">
            <LayoutGrid className="w-5 h-5 text-gray-900" />
          </div>
          <span className="font-bold text-gray-800 text-lg tracking-tight">CoBoard</span>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600" onClick={handleProfileClick}>
            <User className="w-5 h-5" />
          </button>
          <LogoutButton />
        </div>
      </div>

      {/* Main Content */}
      <main className="pt-24 px-6 pb-24 max-w-7xl mx-auto">
        {/* Whiteboards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          
          <button className="w-1/2 aspect-square flex items-center justify-center bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-full shadow-lg active:scale-95 group">
            <Plus className="w-20 h-20" />
          </button>

          {/* 2. Your Backend Data Will Render Here */}
          {/* whiteboards.map((board) => ( <WhiteboardCard key={board._id} data={board} /> )) */}
               
        </div>
      </main>
    </div>
  );

}

export default Dashboard;
