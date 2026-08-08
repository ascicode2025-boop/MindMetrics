import React from 'react';
import Navbar from '../Navbar';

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
        <section className="relative w-full overflow-hidden flex flex-col" style={{ minHeight: '420px' }}>
            {/* Background Ellipses */}
            <div className="hero-bg-container">
                <div className="hero-ellipse-1"></div>
                <div className="hero-ellipse-2"></div>
                <div className="hero-ellipse-3"></div>
            </div>

            {/* Decorative Star Clusters */}
            <div className="hero-bg-container">
                <div className="star-yellow"><StarShape /></div>
                <div className="star-green"><StarShape /></div>
                <div className="star-blue"><StarShape /></div>
                <div className="star-red"><StarShape /></div>
            </div>

            {/* Navbar Header */}
            <div className="relative z-10">
                <Navbar />
            </div>

            {/* Hero Main Content */}
            <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-8 md:px-16 flex flex-col justify-start pt-10 md:pt-16">
                <div className="max-w-3xl space-y-6">
                    {/* Main Title */}
                    <h1 className="hero-title">
                        TEMUKAN KEPRIBADIAN<br />
                        DIRIMU
                    </h1>

                    {/* CTA Registration Button */}
                    <div>
                        <a
                            href="/register"
                            className="hero-btn-register inline-block bg-gradient-to-r from-[#caeff8] via-[#aae4f4] to-[#78d5eb] text-[#09293e] px-8 py-3.5 rounded-full shadow-[0_6px_20px_rgba(40,140,175,0.4)] hover:shadow-[0_8px_25px_rgba(40,140,175,0.55)] hover:scale-105 active:scale-95 transition-all duration-200 border border-white/40"
                        >
                            Registrasi Disini!
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
