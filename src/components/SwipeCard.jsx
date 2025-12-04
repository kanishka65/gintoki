import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function SwipeCard({ task, onSwipe }) {
    const navigate = useNavigate();

    // Use first photo or a default gradient
    const hasPhoto = task.photos && task.photos.length > 0;
    const bgImage = hasPhoto ? `url(${task.photos[0]})` : null;

    return (
        <div
            className="relative w-full h-full bg-gray-800 rounded-3xl overflow-hidden shadow-2xl cursor-pointer group"
            onClick={() => navigate(`/tasks/${task._id}`)}
        >
            {/* Background Image or Gradient */}
            {hasPhoto ? (
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: bgImage }}
                />
            ) : (
                <div className="absolute inset-0 bg-hero-gradient flex items-center justify-center">
                    <div className="text-9xl opacity-20">🛠️</div>
                </div>
            )}

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                {/* Category Tag */}
                {task.category && (
                    <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold mb-3 border border-white/10">
                        {task.category}
                    </span>
                )}

                {/* Title & Price */}
                <div className="flex justify-between items-end mb-2">
                    <h2 className="font-display text-3xl font-bold leading-tight flex-1 mr-4 text-shadow-sm">
                        {task.title}
                    </h2>
                    <div className="text-right">
                        <div className="text-3xl font-bold text-accent-coral text-shadow-sm">
                            ₹{task.price}
                        </div>
                    </div>
                </div>

                {/* Location */}
                <div className="flex items-center text-white/80 mb-3 text-sm font-medium">
                    {task.isRemote ? (
                        <>
                            <span className="mr-1">💻</span> Remote
                        </>
                    ) : (
                        <>
                            <span className="mr-1">📍</span>
                            {task.distance ? `${task.distance.toFixed(1)} km away` : 'Nearby'}
                        </>
                    )}
                </div>

                {/* Description (Truncated) */}
                <p className="text-white/70 text-sm line-clamp-2 mb-4">
                    {task.description}
                </p>

                {/* Hint */}
                <div className="text-center text-white/30 text-xs uppercase tracking-widest font-bold">
                    Tap for details
                </div>
            </div>
        </div>
    );
}
