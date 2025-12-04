import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

export default function AdminLayout() {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const navItems = [
        { path: '/admin', label: 'Dashboard', icon: '📊' },
        { path: '/admin/users', label: 'Users', icon: '👥' },
        { path: '/admin/tasks', label: 'Tasks', icon: '📋' },
        { path: '/admin/transactions', label: 'Transactions', icon: '💰' },
        { path: '/admin/settings', label: 'Settings', icon: '⚙️' },
    ];

    return (
        <div className="min-h-screen bg-gray-900 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col">
                <div className="p-6 border-b border-gray-700">
                    <h1 className="font-display text-2xl font-bold text-white">
                        OddJobs <span className="text-primary text-sm">Admin</span>
                    </h1>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center px-4 py-3 rounded-xl transition-all ${isActive(item.path)
                                    ? 'bg-primary text-white shadow-soft'
                                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <span className="mr-3 text-xl">{item.icon}</span>
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-700">
                    <Link to="/" className="flex items-center px-4 py-3 text-white/50 hover:text-white transition-colors">
                        <span className="mr-3">⬅️</span>
                        Back to App
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <header className="bg-gray-800/50 backdrop-blur-md border-b border-gray-700 p-6 sticky top-0 z-10">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-semibold text-white">
                            {navItems.find(i => i.path === location.pathname)?.label || 'Admin'}
                        </h2>
                        <div className="flex items-center gap-4">
                            <span className="text-white/70 text-sm">Admin User</span>
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-accent-purple"></div>
                        </div>
                    </div>
                </header>

                <div className="p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
