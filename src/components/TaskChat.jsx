import React, { useState, useEffect, useRef } from 'react';
import API from '../services/api';
import { socket } from '../services/socket';

export default function TaskChat({ taskId, onClose }) {
    const [chat, setChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const messagesEndRef = useRef(null);

    const uid = localStorage.getItem('uid') || 'test-uid';

    useEffect(() => {
        fetchChat();
    }, [taskId]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const fetchChat = async () => {
        try {
            setLoading(true);
            setError(null);
            const res = await API.get(`/chat/task/${taskId}`, { params: { uid } });
            setChat(res.data.chat);
            setMessages(res.data.messages || []);
        } catch (err) {
            console.error('Error fetching chat:', err);
            setError(err.response?.data?.error || 'Failed to load chat');
        } finally {
            setLoading(false);
        }
    };



    // ...

    useEffect(() => {
        if (taskId) {
            socket.emit('join:task', taskId);

            socket.on('server:chat:message', (msg) => {
                setMessages(prev => {
                    // Avoid duplicates if we added it optimistically
                    if (prev.some(m => m._id === msg._id)) return prev;
                    return [...prev, msg];
                });
            });

            return () => {
                socket.off('server:chat:message');
            };
        }
    }, [taskId]);

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        try {
            const res = await API.post('/chat/message', {
                chatId: chat._id,
                uid,
                content: newMessage
            });

            // We rely on the socket to add the message to the list
            // But for immediate feedback/latency, we can add it if we want
            // For now, let's just clear the input and wait for socket (or add from response)

            // Actually, adding from response is safer for now to ensure it appears even if socket fails
            setMessages(prev => [...prev, res.data.message]);
            setNewMessage('');
        } catch (err) {
            console.error('Error sending message:', err);
            alert('Failed to send message');
        }
    };

    if (loading) {
        return (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <div className="bg-gray-800 rounded-2xl p-8">
                    <div className="text-white text-lg">Loading chat...</div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <div className="bg-gray-800 rounded-2xl p-8 max-w-md">
                    <h3 className="text-white text-xl font-bold mb-4">⚠️ Chat Unavailable</h3>
                    <p className="text-white/70 mb-6">{error}</p>
                    <button
                        onClick={onClose}
                        className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-xl transition"
                    >
                        Close
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-2xl w-full max-w-2xl h-[600px] flex flex-col border border-white/10 shadow-2xl">
                {/* Header */}
                <div className="p-4 border-b border-white/10 flex justify-between items-center">
                    <div>
                        <h3 className="text-white text-lg font-bold">{chat?.task?.title}</h3>
                        <span className="text-white/50 text-sm">{chat?.task?.status}</span>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-white/70 hover:text-white text-2xl"
                    >
                        ✕
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.length === 0 ? (
                        <div className="text-center text-white/50 mt-8">
                            <p>No messages yet. Start the conversation!</p>
                        </div>
                    ) : (
                        messages.map((msg, idx) => {
                            const isMine = msg.senderId?.uid === uid;
                            return (
                                <div
                                    key={idx}
                                    className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[70%] rounded-2xl px-4 py-3 ${isMine
                                            ? 'bg-primary text-white'
                                            : 'bg-gray-700 text-white'
                                            }`}
                                    >
                                        {!isMine && (
                                            <div className="text-xs text-white/70 mb-1">
                                                {msg.senderId?.name || 'User'}
                                            </div>
                                        )}
                                        <div>{msg.text}</div>
                                        <div className="text-xs text-white/50 mt-1">
                                            {new Date(msg.createdAt).toLocaleTimeString()}
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <form onSubmit={sendMessage} className="p-4 border-t border-white/10">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Type a message..."
                            className="flex-1 bg-gray-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <button
                            type="submit"
                            disabled={!newMessage.trim()}
                            className="px-6 py-3 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Send
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
