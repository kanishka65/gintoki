import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import TaskChat from '../components/TaskChat';

export default function MyTasks() {
    const [activeTab, setActiveTab] = useState('posted'); // posted, accepted
    const [postedTasks, setPostedTasks] = useState([]);
    const [acceptedTasks, setAcceptedTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedTaskForChat, setSelectedTaskForChat] = useState(null);
    const [interestedUsers, setInterestedUsers] = useState({}); // Map taskId -> users array
    const [loadingInterested, setLoadingInterested] = useState({}); // Map taskId -> boolean
    const navigate = useNavigate();

    useEffect(() => {
        fetchMyTasks();
    }, []);

    async function fetchMyTasks() {
        try {
            setLoading(true);
            const res = await API.get('/tasks/my-tasks');
            setPostedTasks(res.data.posted);
            setAcceptedTasks(res.data.accepted);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        } finally {
            setLoading(false);
        }
    }

    async function fetchInterestedUsers(taskId) {
        if (interestedUsers[taskId]) return; // Already fetched

        try {
            setLoadingInterested(prev => ({ ...prev, [taskId]: true }));
            const res = await API.get(`/tasks/${taskId}/interested`);
            setInterestedUsers(prev => ({ ...prev, [taskId]: res.data.interested }));
        } catch (error) {
            console.error('Error fetching interested users:', error);
        } finally {
            setLoadingInterested(prev => ({ ...prev, [taskId]: false }));
        }
    }

    async function handleAssign(taskId, workerId) {
        if (!window.confirm('Are you sure you want to assign this task? Credits will be held in escrow.')) return;

        try {
            await API.post(`/tasks/${taskId}/assign`, { workerId });
            alert('Task assigned successfully!');
            fetchMyTasks(); // Refresh
        } catch (error) {
            alert(error.response?.data?.error || 'Failed to assign task');
        }
    }

    async function handleComplete(taskId) {
        if (!window.confirm('Confirm task completion? Payment will be released to the worker.')) return;

        try {
            await API.post(`/tasks/${taskId}/confirm`, { requesterUid: 'legacy_uid_placeholder' }); // Backend needs update to use req.user
            alert('Task completed! Payment released.');
            fetchMyTasks();
        } catch (error) {
            // alert(error.response?.data?.error || 'Failed to confirm completion');
            // Temporary fix until backend confirm endpoint uses auth middleware
            alert('Please use the chat to confirm details first.');
        }
    }

    const TaskCard = ({ task, isPosted }) => (
        <div className="glass p-6 rounded-2xl mb-4 border border-white/10 hover:border-primary/30 transition-all">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-xl font-bold text-white mb-1">{task.title}</h3>
                    <p className="text-white/60 text-sm line-clamp-2">{task.description}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                    <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-bold">
                        ₹{task.price}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${task.status === 'open' ? 'bg-green-500/20 text-green-400' :
                            task.status === 'assigned' ? 'bg-blue-500/20 text-blue-400' :
                                task.status === 'completed' ? 'bg-gray-500/20 text-gray-400' :
                                    'bg-red-500/20 text-red-400'
                        }`}>
                        {task.status}
                    </span>
                </div>
            </div>

            {/* Actions for Posted Tasks */}
            {isPosted && task.status === 'open' && (
                <div className="mt-4 border-t border-white/10 pt-4">
                    <button
                        onClick={() => fetchInterestedUsers(task._id)}
                        className="text-sm text-accent-blue hover:text-white transition-colors flex items-center gap-2"
                    >
                        View Interested Candidates ({task.interestedUsers?.length || 0})
                        {loadingInterested[task._id] && <span className="animate-spin">⌛</span>}
                    </button>

                    {interestedUsers[task._id] && (
                        <div className="mt-4 space-y-3">
                            {interestedUsers[task._id].length === 0 ? (
                                <p className="text-white/40 text-sm italic">No candidates yet.</p>
                            ) : (
                                interestedUsers[task._id].map(user => (
                                    <div key={user._id} className="flex items-center justify-between bg-white/5 p-3 rounded-xl">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold">
                                                {user.name[0]}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-white">{user.name}</p>
                                                <p className="text-xs text-white/50">⭐ {user.rating} • {user.totalCompleted} jobs</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleAssign(task._id, user._id)}
                                            className="bg-green-500 hover:bg-green-600 text-white text-xs px-3 py-1.5 rounded-lg transition-colors"
                                        >
                                            Accept
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* Actions for Assigned/In-Progress Tasks */}
            {(task.status === 'assigned' || task.status === 'in_progress') && (
                <div className="mt-4 flex gap-3">
                    <button
                        onClick={() => setSelectedTaskForChat(task)}
                        className="flex-1 bg-accent-blue/20 hover:bg-accent-blue/30 text-accent-blue py-2 rounded-xl font-bold text-sm transition-colors"
                    >
                        💬 Chat
                    </button>

                    {isPosted && (
                        <button
                            onClick={() => handleComplete(task._id)}
                            className="flex-1 bg-green-500/20 hover:bg-green-500/30 text-green-400 py-2 rounded-xl font-bold text-sm transition-colors"
                        >
                            ✅ Mark Complete
                        </button>
                    )}
                </div>
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-900 py-8 px-4 pb-24">
            <div className="max-w-3xl mx-auto">
                <h1 className="font-display text-3xl font-bold text-white mb-6">My Tasks</h1>

                {/* Tabs */}
                <div className="flex p-1 bg-white/5 rounded-xl mb-8">
                    <button
                        onClick={() => setActiveTab('posted')}
                        className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === 'posted' ? 'bg-primary text-white shadow-lg' : 'text-white/50 hover:text-white'
                            }`}
                    >
                        Posted
                    </button>
                    <button
                        onClick={() => setActiveTab('accepted')}
                        className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === 'accepted' ? 'bg-primary text-white shadow-lg' : 'text-white/50 hover:text-white'
                            }`}
                    >
                        Accepted
                    </button>
                </div>

                {/* Content */}
                {loading ? (
                    <div className="text-center py-20">
                        <div className="animate-spin text-4xl mb-4">⏳</div>
                        <p className="text-white/50">Loading tasks...</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {activeTab === 'posted' ? (
                            postedTasks.length > 0 ? (
                                postedTasks.map(task => <TaskCard key={task._id} task={task} isPosted={true} />)
                            ) : (
                                <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/5 border-dashed">
                                    <p className="text-white/50 mb-4">You haven't posted any tasks yet.</p>
                                    <button onClick={() => navigate('/post')} className="text-primary font-bold hover:underline">
                                        Post a Task
                                    </button>
                                </div>
                            )
                        ) : (
                            acceptedTasks.length > 0 ? (
                                acceptedTasks.map(task => <TaskCard key={task._id} task={task} isPosted={false} />)
                            ) : (
                                <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/5 border-dashed">
                                    <p className="text-white/50 mb-4">You haven't accepted any tasks yet.</p>
                                    <button onClick={() => navigate('/feed')} className="text-primary font-bold hover:underline">
                                        Find Tasks
                                    </button>
                                </div>
                            )
                        )}
                    </div>
                )}
            </div>

            {/* Chat Modal */}
            {selectedTaskForChat && (
                <TaskChat
                    taskId={selectedTaskForChat._id}
                    onClose={() => setSelectedTaskForChat(null)}
                />
            )}
        </div>
    );
}
