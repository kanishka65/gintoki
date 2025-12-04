import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import SwipeCard from './SwipeCard';

export default function SwipeStack({ tasks, onSwipe, loading }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Keyboard controls
    useEffect(() => {
        const handleKeyPress = (e) => {
            if (currentIndex >= tasks.length) return;

            if (e.key === 'ArrowLeft') {
                onSwipe('left', tasks[currentIndex]);
                setCurrentIndex(prev => prev + 1);
            } else if (e.key === 'ArrowRight') {
                onSwipe('right', tasks[currentIndex]);
                setCurrentIndex(prev => prev + 1);
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [currentIndex, tasks, onSwipe]);

    const handleDragEnd = (event, info, task) => {
        const threshold = 100;
        if (info.offset.x > threshold) {
            onSwipe('right', task);
            setCurrentIndex(prev => prev + 1);
        } else if (info.offset.x < -threshold) {
            onSwipe('left', task);
            setCurrentIndex(prev => prev + 1);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-96">
                <div className="text-white text-xl">Loading tasks...</div>
            </div>
        );
    }

    if (currentIndex >= tasks.length) {
        return (
            <div className="text-center py-20">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-white text-2xl font-bold mb-2">All Caught Up!</h3>
                <p className="text-white/70">No more tasks in your area right now</p>
                <p className="text-white/50 mt-2">Check back later for new opportunities</p>
            </div>
        );
    }

    // Show current card and next 2 cards for stack effect
    const visibleTasks = tasks.slice(currentIndex, currentIndex + 3).reverse();

    return (
        <div className="relative h-[600px] w-full flex justify-center items-center overflow-hidden perspective-1000">
            <div className="relative w-full max-w-md h-full flex items-center justify-center">
                <AnimatePresence>
                    {visibleTasks.map((task, index) => {
                        // Calculate position in stack (0 = top, 1 = second, 2 = third)
                        // visibleTasks is reversed, so last item is top
                        const stackIndex = visibleTasks.length - 1 - index;
                        const isTop = stackIndex === 0;

                        return (
                            <Card
                                key={task._id}
                                task={task}
                                index={stackIndex}
                                isTop={isTop}
                                onDragEnd={(e, i) => handleDragEnd(e, i, task)}
                            />
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Keyboard Hint */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                <div className="glass px-6 py-3 rounded-full text-white/50 text-sm font-medium backdrop-blur-md border border-white/10">
                    ← Pass • Drag to Swipe • Like →
                </div>
            </div>
        </div>
    );
}

function Card({ task, index, isTop, onDragEnd }) {
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-15, 15]);
    const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

    // Stack styles
    const yOffset = index * 15;
    const scale = 1 - index * 0.05;
    const zIndex = 10 - index;
    const brightness = 1 - index * 0.2;

    return (
        <motion.div
            style={{
                x: isTop ? x : 0,
                y: yOffset,
                rotate: isTop ? rotate : 0,
                opacity: isTop ? opacity : 1,
                scale: scale,
                zIndex: zIndex,
                filter: `brightness(${brightness})`,
                position: 'absolute',
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1rem'
            }}
            drag={isTop ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={onDragEnd}
            initial={{ scale: scale * 0.9, opacity: 0, y: yOffset + 50 }}
            animate={{ scale: scale, opacity: 1, y: yOffset }}
            exit={{ x: x.get() < 0 ? -300 : 300, opacity: 0, transition: { duration: 0.2 } }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
            <div className="w-full max-w-md bg-gray-800 rounded-3xl overflow-hidden shadow-2xl border border-white/10 h-full max-h-[550px]">
                <SwipeCard
                    task={task}
                    onSwipe={(dir) => {
                        onDragEnd(null, { offset: { x: dir === 'right' ? 200 : -200 } });
                    }}
                />
            </div>
        </motion.div>
    );
}
