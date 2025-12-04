import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import NotificationDropdown from '../components/NotificationDropdown';

export default function MainLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-900">
            <header className="w-full bg-hero-gradient text-white py-4 shadow-soft backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-6xl mx-auto flex justify-between items-center px-4">
                    <Link to="/feed" className="font-display text-3xl font-bold tracking-tight hover:scale-105 transition-transform">
                        OddJobs
                    </Link>

                    <nav className="flex items-center gap-6 text-lg font-medium">
                        <Link to="/feed" className="hover:text-accent-blue transition-colors duration-200">Feed</Link>
                        <Link to="/my-tasks" className="hover:text-accent-blue transition-colors duration-200">My Tasks</Link>
                        <Link to="/post" className="hover:text-accent-blue transition-colors duration-200">Post</Link>
                        <Link to="/wallet" className="hover:text-accent-blue transition-colors duration-200">
                            Wallet <span className="bg-white/20 px-2 py-0.5 rounded-full text-sm ml-1">₹{user?.credits || 0}</span>
                        </Link>

                        <div className="flex items-center gap-4 ml-4 pl-4 border-l border-white/20">
                            <NotificationDropdown />
                            <span className="text-sm opacity-80">Hi, {user?.name?.split(' ')[0]}</span>
                            <button
                                onClick={handleLogout}
                                className="text-sm bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors"
                            >
                                Logout
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            <main className="w-full">
                <Outlet />
            </main>
        </div>
    );
}
