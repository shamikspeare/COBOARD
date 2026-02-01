import { useEffect } from 'react';
import useAuth from '../hooks/auth/useAuth';
import useFetchWhiteboards from '../hooks/dashboard/useFetchWhiteboards';
import { useNavigate } from 'react-router-dom';
import LogoutButton from '../components/dashboard/LogoutButton';
import CreateBoardButton from '../components/dashboard/CreateBoardButton';
import { User, Plus, LayoutGrid } from 'lucide-react';
import WhiteboardCards from '../components/dashboard/WhiteboardCards';

const Dashboard = () => {

  const navigate = useNavigate();
  const { data: authUser, isLoading} = useAuth();
  const {data:userWhiteboards} = useFetchWhiteboards();
  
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
          
          <CreateBoardButton />

          {userWhiteboards?.map((board) => (
             <WhiteboardCards key={board._id} board={board} /> ))}
               
        </div>
      </main>
    </div>
  );

}

export default Dashboard;
