import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        console.log('[LOGIN] Form submitted');
        try {
            setError('');
            setLoading(true);
            console.log('[LOGIN] Calling login with:', email);
            await login(email, password);
            console.log('[LOGIN] Login successful, navigating to /feed');
            navigate('/feed');
            console.log('[LOGIN] Navigate called');
        } catch (err) {
            console.error('[LOGIN] Error:', err);
            setError(`Failed to login. Please check your credentials. ${err.message || ''}`);
        } finally {
            setLoading(false);
            console.log('[LOGIN] Login process complete');
        }
    }

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
            <div className="max-w-md w-full glass p-8 rounded-2xl border border-white/10">
                <div className="text-center mb-8">
                    <h1 className="font-display text-4xl font-bold text-white mb-2">
                        Welcome <span className="text-primary">Back</span>
                    </h1>
                    <p className="text-white/60">Sign in to continue to OddJobs</p>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-3 rounded-xl mb-6 text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-white/60 text-sm mb-2">Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div>
                        <label className="block text-white/60 text-sm mb-2">Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                            placeholder="Enter your password"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-xl transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                    >
                        {loading ? 'Signing In...' : 'Sign In'}
                    </button>
                </form>

                <div className="mt-6 text-center text-white/40 text-sm">
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-primary hover:text-white transition-colors">
                        Sign Up
                    </Link>
                </div>
            </div>
        </div>
    );
}
