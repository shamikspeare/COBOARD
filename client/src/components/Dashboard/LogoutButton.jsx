import React from 'react';
import useLogout from '../../hooks/Auth/useLogout';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';

const LogoutButton = () => {
    const navigate = useNavigate();
    const { logout, isPending } = useLogout();

    const handleSubmit = async (e) => {
        e.preventDefault();
        logout(null, {
            onSuccess: () => {
                navigate('/login');
            }
        });
    }

    return (
        <button
            onClick={handleSubmit}
            disabled={isPending}
            className="p-2 hover:bg-red-50 text-gray-600 hover:text-red-500 rounded-full transition-colors disabled:opacity-50"
            title="Logout"
        >
            <LogOut className="w-5 h-5" />
        </button>
    )
}

export default LogoutButton;
