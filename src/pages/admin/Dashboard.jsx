import React, { useEffect, useState } from 'react';
import API from '../../services/api';

export default function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await API.get('/admin/stats');
            setStats(res.data);
        } catch (error) {
            console.error('Error fetching admin stats:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="text-white">Loading stats...</div>;
    if (!stats) return <div className="text-red-400">Failed to load stats</div>;

    return (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Users"
                    value={stats.users}
                    icon="👥"
                    color="bg-blue-500/20 text-blue-400"
                />
                <StatCard
                    title="Active Tasks"
                    value={stats.tasks.active}
                    icon="⚡"
                    color="bg-yellow-500/20 text-yellow-400"
                />
                <StatCard
                    title="Completed Tasks"
                    value={stats.tasks.completed}
                    icon="✅"
                    color="bg-green-500/20 text-green-400"
                />
                <StatCard
                    title="Total Revenue"
                    value={`₹${stats.revenue}`}
                    icon="💰"
                    color="bg-purple-500/20 text-purple-400"
                />
            </div>

            {/* Recent Activity (Placeholder) */}
            <div className="glass rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-xl">
                                    🔔
                                </div>
                                <div>
                                    <p className="text-white font-medium">New task posted</p>
                                    <p className="text-white/50 text-sm">2 minutes ago</p>
                                </div>
                            </div>
                            <span className="text-primary text-sm font-medium">View</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon, color }) {
    return (
        <div className="glass p-6 rounded-2xl border border-white/10 hover-lift">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${color}`}>
                    <span className="text-2xl">{icon}</span>
                </div>
                <span className="text-white/40 text-sm">Last 30 days</span>
            </div>
            <h3 className="text-3xl font-bold text-white mb-1">{value}</h3>
            <p className="text-white/60 font-medium">{title}</p>
        </div>
    );
}
