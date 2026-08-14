import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function AuthCharacters() {
    const [isHovered, setIsHovered] = useState(false);

    // Mouse Tracking Motion Values for Parallax Effect
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth Spring Physics for Mouse Movement
    const springConfig = { damping: 25, stiffness: 150 };
    const smoothMouseX = useSpring(mouseX, springConfig);
    const smoothMouseY = useSpring(mouseY, springConfig);

    // Dynamic Transformations for Female Character
    const femaleX = useTransform(smoothMouseX, [-0.5, 0.5], [-12, 12]);
    const femaleY = useTransform(smoothMouseY, [-0.5, 0.5], [-8, 8]);
    const femaleRotate = useTransform(smoothMouseX, [-0.5, 0.5], [-4, 4]);

    // Dynamic Transformations for Male Character (Slightly Opposing Parallax Depth)
    const maleX = useTransform(smoothMouseX, [-0.5, 0.5], [10, -10]);
    const maleY = useTransform(smoothMouseY, [-0.5, 0.5], [-10, 10]);
    const maleRotate = useTransform(smoothMouseX, [-0.5, 0.5], [3, -3]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            const { innerWidth, innerHeight } = window;
            // Normalize mouse coordinates from -0.5 to 0.5
            const normalizedX = (e.clientX / innerWidth) - 0.5;
            const normalizedY = (e.clientY / innerHeight) - 0.5;

            mouseX.set(normalizedX);
            mouseY.set(normalizedY);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <motion.div 
            className="auth-characters relative flex items-end justify-center gap-1 sm:gap-2 mt-auto w-full cursor-pointer select-none"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
            {/* Background Ambient Glow & Sparkle Accents */}
            <motion.div 
                animate={{ scale: [1, 1.12, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 m-auto w-48 h-48 bg-white/40 rounded-full blur-xl pointer-events-none"
            ></motion.div>

            {/* Sparkle Star 1 */}
            <motion.div
                animate={{ y: [-3, 3, -3], rotate: [0, 15, -15, 0], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-4 left-3 pointer-events-none text-yellow-300 drop-shadow-sm"
            >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>
                </svg>
            </motion.div>

            {/* Sparkle Star 2 */}
            <motion.div
                animate={{ y: [3, -3, 3], rotate: [0, -20, 20, 0], opacity: [0.5, 0.9, 0.5] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
                className="absolute top-10 right-4 pointer-events-none text-white/80 drop-shadow-sm"
            >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>
                </svg>
            </motion.div>

            {/* Female Character Image Container */}
            <motion.div
                style={{ x: femaleX, y: femaleY, rotate: femaleRotate }}
                animate={{
                    y: isHovered ? [-5, -14, -5] : [0, -8, 0],
                    scale: isHovered ? 1.05 : 1
                }}
                transition={{
                    y: {
                        duration: isHovered ? 2.5 : 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                    },
                    scale: { type: "spring", stiffness: 300, damping: 20 }
                }}
                className="relative shrink-0 flex items-end justify-center max-w-[49%]"
            >
                <img 
                    src="/Assets/Prempuan.png" 
                    alt="Karakter Perempuan MindMetrics" 
                    className="auth-character-img w-auto object-contain pointer-events-none" 
                />
            </motion.div>

            {/* Male Character Image Container */}
            <motion.div
                style={{ x: maleX, y: maleY, rotate: maleRotate }}
                animate={{
                    y: isHovered ? [-7, -16, -7] : [0, -9, 0],
                    scale: isHovered ? 1.05 : 1
                }}
                transition={{
                    y: {
                        duration: isHovered ? 2.2 : 4.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5
                    },
                    scale: { type: "spring", stiffness: 300, damping: 20 }
                }}
                className="relative shrink-0 flex items-end justify-center max-w-[49%]"
            >
                <img 
                    src="/Assets/Laki-laki.png" 
                    alt="Karakter Laki-laki MindMetrics" 
                    className="auth-character-img w-auto object-contain pointer-events-none" 
                />
            </motion.div>
        </motion.div>
    );
}
