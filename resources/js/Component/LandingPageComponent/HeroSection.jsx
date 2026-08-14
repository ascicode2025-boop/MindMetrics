import React from 'react';
import Navbar from '../Navbar';
import { motion } from 'framer-motion';

// Reusable 5-point star SVG path
function StarShape() {
    return (
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
    );
}

export default function HeroSection() {
    return (
        <section className="relative w-full overflow-hidden flex flex-col min-h-[300px] md:min-h-[340px]">
            {/* Background Ellipses */}
            <div className="hero-bg-container">
                <div className="hero-ellipse-1"></div>
                <div className="hero-ellipse-2"></div>
                <div className="hero-ellipse-3"></div>
            </div>

            {/* Decorative Star Clusters */}
            <div className="hero-bg-container">
                <motion.div 
                    initial={{ y: -30, opacity: 0, scale: 0.6 }} 
                    animate={{ y: 0, opacity: 1, scale: 1 }} 
                    transition={{ duration: 0.8, ease: "easeOut" }} 
                    className="star-yellow animate-float"
                >
                    <StarShape />
                </motion.div>
                <motion.div 
                    initial={{ y: -30, opacity: 0, scale: 0.6 }} 
                    animate={{ y: 0, opacity: 1, scale: 1 }} 
                    transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }} 
                    className="star-green animate-float-reverse" 
                    style={{ animationDelay: '0.8s' }}
                >
                    <StarShape />
                </motion.div>
                <motion.div 
                    initial={{ y: -30, opacity: 0, scale: 0.6 }} 
                    animate={{ y: 0, opacity: 1, scale: 1 }} 
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }} 
                    className="star-blue animate-float" 
                    style={{ animationDelay: '1.6s' }}
                >
                    <StarShape />
                </motion.div>
                <motion.div 
                    initial={{ y: -30, opacity: 0, scale: 0.6 }} 
                    animate={{ y: 0, opacity: 1, scale: 1 }} 
                    transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }} 
                    className="star-red animate-float-reverse" 
                    style={{ animationDelay: '1.2s' }}
                >
                    <StarShape />
                </motion.div>
            </div>

            {/* Navbar Header */}
            <motion.div 
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10"
            >
                <Navbar />
            </motion.div>

            {/* Hero Main Content */}
            <div className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-6 md:px-10 flex flex-col justify-start pt-4 md:pt-6 pb-6">
                <div className="max-w-2xl space-y-4">
                    {/* Main Title */}
                    <motion.h1 
                        initial={{ x: -60, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8, type: "spring", stiffness: 100, damping: 15 }}
                        className="hero-title"
                    >
                        TEMUKAN KEPRIBADIAN<br />
                        DIRIMU
                    </motion.h1>

                    {/* CTA Registration Button */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                        className="pt-1"
                    >
                        <motion.a
                            href="/register"
                            whileHover={{ scale: 1.06, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            className="hero-btn-register inline-block bg-gradient-to-r from-[#caeff8] via-[#aae4f4] to-[#78d5eb] text-[#09293e] px-6 py-2.5 md:px-7 md:py-3 rounded-full shadow-[0_4px_16px_rgba(40,140,175,0.35)] hover:shadow-[0_8px_24px_rgba(40,140,175,0.55)] transition-shadow duration-200 border border-white/40 font-bold"
                        >
                            Registrasi Disini!
                        </motion.a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
