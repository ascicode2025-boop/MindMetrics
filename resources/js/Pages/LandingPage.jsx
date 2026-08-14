import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../../css/LandingPage/LandingPage.css';
import HeroSection from '../Component/LandingPageComponent/HeroSection';
import DiscOverviewSection from '../Component/LandingPageComponent/DiscOverviewSection';
import DiscDetailsSection from '../Component/LandingPageComponent/DiscDetailsSection';
import StepsSection from '../Component/LandingPageComponent/StepsSection';
import Footer from '../Component/Footer';

export default function LandingPage() {
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setShowScrollTop(true);
            } else {
                setShowScrollTop(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <main className="w-full min-h-screen landing-page-bg text-[#0d283e] font-sans overflow-x-hidden selection:bg-[#52bce3] selection:text-white relative">
            {/* Hero Header Section */}
            <HeroSection />

            {/* Main Sections Container (Figma Unified Container Card) */}
            <div className="max-w-4xl mx-auto px-3 sm:px-6 md:px-8 pb-0">
                <motion.div 
                    initial={{ opacity: 0, y: 45 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="relative overflow-hidden w-full explanation-card-bg rounded-t-[24px] md:rounded-t-[30px] rounded-b-none pt-4 sm:pt-6 md:pt-8 px-4 sm:px-6 md:px-8 pb-0 shadow-md"
                >
                    {/* Top-Left Decorative Accent Blob */}
                    <motion.div 
                        animate={{ 
                            scale: [1, 1.1, 1],
                            opacity: [0.35, 0.55, 0.35]
                        }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-10 -left-10 w-36 h-36 bg-white/40 rounded-full blur-xs pointer-events-none"
                    ></motion.div>

                    {/* Nested Sections */}
                    <div className="relative z-10 space-y-6 sm:space-y-8 md:space-y-10">
                        {/* Section 1: Kenali Dirimu Lebih Dalam dengan DISC */}
                        <DiscOverviewSection />

                        {/* Heading */}
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="section-title-disc text-center my-3 sm:my-4 md:my-6 text-lg sm:text-xl md:text-2xl"
                        >
                            Apa itu DISC?
                        </motion.h2>

                        {/* Section 2: Apa itu DISC? */}
                        <DiscDetailsSection />

                        {/* Section 3: Ketahui Dirimu dengan 3 Langkah Sederhana */}
                        <StepsSection />
                    </div>
                    <Footer />
                </motion.div>
            </div>

            {/* Auto Scroll To Top Floating Button */}
            <AnimatePresence>
                {showScrollTop && (
                    <motion.button
                        onClick={scrollToTop}
                        initial={{ opacity: 0, scale: 0.4, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.4, y: 20 }}
                        whileHover={{ scale: 1.12, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                        aria-label="Scroll to Top"
                        className="fixed bottom-6 right-6 z-50 p-2.5 md:p-3 bg-gradient-to-r from-[#59b8cb] to-[#398FA7] text-white rounded-full shadow-[0_4px_16px_rgba(57,143,167,0.45)] hover:shadow-[0_8px_24px_rgba(57,143,167,0.65)] flex items-center justify-center group cursor-pointer border border-white/30"
                    >
                        <svg 
                            className="w-5 h-5 transform group-hover:-translate-y-1 transition-transform duration-200" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor" 
                            strokeWidth={2.5}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                        </svg>
                    </motion.button>
                )}
            </AnimatePresence>
        </main>
    );
}
