import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Tooltip({ text, children, position = 'top' }) {
    const [isVisible, setIsVisible] = useState(false);

    const positions = {
        top: { bottom: '100%', left: '50%', x: '-50%', mb: '0.5rem' },
        bottom: { top: '100%', left: '50%', x: '-50%', mt: '0.5rem' },
        left: { right: '100%', top: '50%', y: '-50%', mr: '0.5rem' },
        right: { left: '100%', top: '50%', y: '-50%', ml: '0.5rem' },
    };

    return (
        <div
            className="relative inline-block"
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
            onClick={() => setIsVisible(!isVisible)} // Mobile support
        >
            {children}

            <AnimatePresence>
                {isVisible && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        style={positions[position]}
                        className="absolute z-50 w-max max-w-xs px-3 py-2 bg-gray-800 text-white text-xs font-medium rounded-lg shadow-xl border border-white/10 pointer-events-none"
                    >
                        {text}
                        {/* Arrow */}
                        <div
                            className={`absolute w-2 h-2 bg-gray-800 border-white/10 transform rotate-45
                ${position === 'top' ? 'bottom-[-5px] left-1/2 -translate-x-1/2 border-b border-r' : ''}
                ${position === 'bottom' ? 'top-[-5px] left-1/2 -translate-x-1/2 border-t border-l' : ''}
                ${position === 'left' ? 'right-[-5px] top-1/2 -translate-y-1/2 border-t border-r' : ''}
                ${position === 'right' ? 'left-[-5px] top-1/2 -translate-y-1/2 border-b border-l' : ''}
              `}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
