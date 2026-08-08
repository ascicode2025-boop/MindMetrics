import React from 'react';
import { auth } from '../services/api';

export default function Navbar() {
    const isAuthenticated = auth.isAuthenticated();
    const user = auth.getUser();
    
    const handleSmoothScroll = (e, targetId) => {
        e.preventDefault();
        const element = document.getElementById(targetId);
        if (element) {
            const yOffset = -64; // 64px top breathing room space
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };

    const handleDashboardClick = (e) => {
        e.preventDefault();
        const path = user?.role === 'admin' ? '/admin/dashboard' : '/peserta/dashboard';
        window.history.pushState({}, '', path);
        window.dispatchEvent(new PopStateEvent('popstate'));
    };

    return (
        <header className="w-full px-6 py-6 flex flex-wrap items-center justify-center gap-6 md:gap-12">
            {/* Logo Brand */}
            <div className="flex items-center">
                <a href="/" className="inline-block transition-transform hover:scale-105">
                    <img 
                        src="/Assets/LOGO.png" 
                        alt="Mind Metrics Logo" 
                        className="h-16 md:h-20 w-auto object-contain drop-shadow-sm" 
                    />
                </a>
            </div>

            {/* Navigation Pill */}
            <nav className="border border-black rounded-full px-6 py-1.5 md:px-8 md:py-2 flex items-center gap-6 md:gap-10 bg-white/30 backdrop-blur-xs shadow-sm">
                <a 
                    href="#disc" 
                    onClick={(e) => handleSmoothScroll(e, 'disc')}
                    className="font-extrabold text-[#0f2942] tracking-wider text-sm md:text-base hover:opacity-75 transition-opacity"
                >
                    DISC
                </a>
                <a 
                    href="#alur" 
                    onClick={(e) => handleSmoothScroll(e, 'alur')}
                    className="font-extrabold text-[#0f2942] tracking-wider text-sm md:text-base hover:opacity-75 transition-opacity"
                >
                    ALUR
                </a>
                
                {isAuthenticated ? (
                    <a 
                        href={user?.role === 'admin' ? '/admin/dashboard' : '/peserta/dashboard'} 
                        onClick={handleDashboardClick}
                        className="bg-gradient-to-r from-[#65cdf0] via-[#89e1f8] to-[#c6f3fd] text-[#072435] font-extrabold tracking-wider text-sm md:text-base px-6 md:px-8 py-2 md:py-2.5 rounded-full shadow-[0_4px_12px_rgba(72,192,235,0.35)] hover:shadow-[0_6px_16px_rgba(72,192,235,0.5)] hover:scale-[1.02] active:scale-95 transition-all duration-200 inline-block text-center"
                    >
                        DASHBOARD
                    </a>
                ) : (
                    <a 
                        href="/login" 
                        className="bg-gradient-to-r from-[#65cdf0] via-[#89e1f8] to-[#c6f3fd] text-[#072435] font-extrabold tracking-wider text-sm md:text-base px-6 md:px-8 py-2 md:py-2.5 rounded-full shadow-[0_4px_12px_rgba(72,192,235,0.35)] hover:shadow-[0_6px_16px_rgba(72,192,235,0.5)] hover:scale-[1.02] active:scale-95 transition-all duration-200 inline-block text-center"
                    >
                        MASUK
                    </a>
                )}
            </nav>
        </header>
    );
}
