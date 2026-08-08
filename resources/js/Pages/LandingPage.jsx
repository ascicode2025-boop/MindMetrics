import React, { useState, useEffect } from 'react';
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
            <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pb-0">
                <div className="relative overflow-hidden w-full explanation-card-bg rounded-t-[28px] md:rounded-t-[36px] rounded-b-none pt-6 md:pt-10 px-6 md:px-10 pb-0 shadow-md animate-fade-in-up">
                    {/* Top-Left Decorative Accent Blob */}
                    <div className="absolute -top-10 -left-10 w-44 h-44 bg-white/40 rounded-full blur-xs pointer-events-none"></div>

                    {/* Nested Sections */}
                    <div className="relative z-10 space-y-10">
                        {/* Section 1: Kenali Dirimu Lebih Dalam dengan DISC */}
                        <DiscOverviewSection />

                        {/* Heading */}
                        <h2 className="section-title-disc text-center mb-8">
                            Apa itu DISC?
                        </h2>

                        {/* Section 2: Apa itu DISC? */}
                        <DiscDetailsSection />

                        {/* Section 3: Ketahui Dirimu dengan 3 Langkah Sederhana */}
                        <StepsSection />
                    </div>
                    <Footer />
                </div>
            </div>

            {/* Auto Scroll To Top Floating Button */}
            {showScrollTop && (
                <button
                    onClick={scrollToTop}
                    aria-label="Scroll to Top"
                    className="fixed bottom-8 right-8 z-50 p-3.5 md:p-4 bg-gradient-to-r from-[#59b8cb] to-[#398FA7] text-white rounded-full shadow-[0_6px_22px_rgba(57,143,167,0.45)] hover:shadow-[0_8px_28px_rgba(57,143,167,0.65)] hover:scale-110 active:scale-95 transition-all duration-300 animate-bounce-slow flex items-center justify-center group cursor-pointer border border-white/30"
                >
                    <svg 
                        className="w-6 h-6 transform group-hover:-translate-y-1 transition-transform duration-200" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor" 
                        strokeWidth={2.5}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                    </svg>
                </button>
            )}
        </main>
    );
}
