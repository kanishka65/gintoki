import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WelcomeModal({ isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="bg-gray-900 border border-white/10 rounded-3xl p-8 max-w-md w-full text-center relative overflow-hidden shadow-2xl"
                >
                    {/* Confetti/Background Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent-blue/20 pointer-events-none" />

                    <div className="relative z-10">
                        <div className="text-6xl mb-6 animate-bounce">🎉</div>

                        <h2 className="font-display text-3xl font-bold text-white mb-2">
                            Welcome to OddJobs!
                        </h2>

                        <p className="text-white/70 mb-6">
                            You've successfully joined the community. Here's a little something to get you started.
                        </p>

                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
                            <p className="text-sm text-white/50 uppercase tracking-wider font-bold mb-1">
                                New User Bonus
                            </p>
                            <div className="text-4xl font-bold text-primary">
                                +500 Credits
                            </div>
                            <p className="text-xs text-white/40 mt-2">
                                Enough to post your first task for free!
                            </p>
                        </div>

                        <button
                            onClick={onClose}
                            className="w-full py-4 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl transition-all hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                        >
                            Let's Get Started 🚀
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
