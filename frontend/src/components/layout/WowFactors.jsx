import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCrown } from 'react-icons/fa';

export function LoadingScreen({ onComplete }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(onComplete, 500); // Wait a bit before unmounting
                    return 100;
                }
                return prev + 5;
            });
        }, 50);

        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <AnimatePresence>
            <motion.div
                exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center overflow-hidden"
            >
                <div className="absolute inset-0 z-0 opacity-20"
                    style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,215,0,0.1) 1px, transparent 0)', backgroundSize: '30px 30px' }}>
                </div>

                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative z-10 flex flex-col items-center"
                >
                    <div className="relative mb-8">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 w-24 h-24 -m-4 rounded-full border border-dashed border-royalGold/30"
                        />
                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 w-28 h-28 -m-6 rounded-full border border-royalGold/10"
                        />
                        <div className="w-16 h-16 rounded-full bg-black border border-royalGold/50 flex items-center justify-center text-3xl text-royalGold shadow-[0_0_30px_rgba(255,215,0,0.5)] z-20 relative">
                            <FaCrown />
                        </div>
                    </div>

                    <h1 className="text-3xl font-heading font-black text-white tracking-widest uppercase mb-6 glow-text drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">
                        The Golden Empire
                    </h1>

                    <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden relative">
                        <motion.div
                            className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-royalGold via-[#FFE866] to-royalGold"
                            style={{ width: `${progress}%` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent w-full animate-shimmer" style={{ backgroundSize: '200% 100%' }}></div>
                    </div>
                    <div className="mt-4 text-royalGold text-sm font-bold tracking-widest">
                        {progress}% / INITIALIZING
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

export function GoldenCursor() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [trailPositions, setTrailPositions] = useState([]);
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const updatePosition = (e) => {
            const newPos = { x: e.clientX, y: e.clientY };
            setMousePosition(newPos);

            // Add to trail, keep only the last 5 positions
            setTrailPositions(prev => {
                const newTrail = [...prev, newPos];
                if (newTrail.length > 5) newTrail.shift();
                return newTrail;
            });
        };

        const handleMouseOver = (e) => {
            // Check if hovering over clickable elements or specific classes
            const isClickable = e.target.closest('a, button, input, [role="button"], .cursor-pointer, .glass-card');
            setIsHovering(!!isClickable);
        };

        window.addEventListener('mousemove', updatePosition);
        window.addEventListener('mouseover', handleMouseOver);

        // Cleanup trail when mouse stops
        const clearTrailInterval = setInterval(() => {
            setTrailPositions(prev => {
                if (prev.length > 0) {
                    const next = [...prev];
                    next.shift();
                    return next;
                }
                return prev;
            });
        }, 50);

        return () => {
            window.removeEventListener('mousemove', updatePosition);
            window.removeEventListener('mouseover', handleMouseOver);
            clearInterval(clearTrailInterval);
        };
    }, []);

    // If mouse hasn't moved yet, don't show custom cursor to prevent it sitting top-left
    if (mousePosition.x === 0 && mousePosition.y === 0) return null;

    return (
        <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
            {/* Trail Elements */}
            <AnimatePresence>
                {trailPositions.map((pos, index) => (
                    <motion.div
                        key={`${pos.x}-${pos.y}-${index}`}
                        initial={{ opacity: 0.8, scale: 1 }}
                        animate={{ opacity: 0, scale: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="absolute w-2 h-2 rounded-full bg-royalGold/40 blur-[2px]"
                        style={{
                            left: pos.x - 4,
                            top: pos.y - 4,
                            // Make older trail parts smaller
                            width: `${(index / 5) * 8}px`,
                            height: `${(index / 5) * 8}px`,
                        }}
                    />
                ))}
            </AnimatePresence>

            {/* Main Outer Aura */}
            <motion.div
                className="absolute border border-royalGold/30 mix-blend-screen"
                animate={{
                    x: mousePosition.x - (isHovering ? 24 : 16),
                    y: mousePosition.y - (isHovering ? 24 : 16),
                    width: isHovering ? 48 : 32,
                    height: isHovering ? 48 : 32,
                    borderRadius: isHovering ? '10px' : '50%',
                    rotate: isHovering ? 45 : 0
                }}
                transition={{
                    type: "spring",
                    stiffness: 150,
                    damping: 15,
                    mass: 0.1
                }}
            >
                <div className="w-full h-full bg-royalGold/10 rounded-inherit opacity-50 blur-sm"></div>
            </motion.div>

            {/* Inner Core */}
            <motion.div
                className="absolute w-2 h-2 rounded-full bg-white shadow-[0_0_15px_rgba(255,215,0,1)]"
                animate={{
                    x: mousePosition.x - 4,
                    y: mousePosition.y - 4,
                    scale: isHovering ? 0 : 1
                }}
                transition={{
                    type: "spring",
                    stiffness: 700,
                    damping: 28,
                    mass: 0.1
                }}
            />

            {/* Hover Core (Replaces inner core when hovering) */}
            <motion.div
                className="absolute flex items-center justify-center text-royalGold drop-shadow-[0_0_10px_rgba(255,215,0,1)]"
                animate={{
                    x: mousePosition.x - 8,
                    y: mousePosition.y - 8,
                    scale: isHovering ? 1 : 0,
                    opacity: isHovering ? 1 : 0
                }}
                transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 20
                }}
            >
                <div className="w-4 h-4 rounded-full border border-royalGold animate-spin-slow" />
                <div className="absolute w-1 h-1 bg-white rounded-full" />
            </motion.div>
        </div>
    );
}
