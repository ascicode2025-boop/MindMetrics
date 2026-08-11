import React from 'react';
import { auth } from '../services/api';

export default function Navbar() {
    const isAuthenticated = auth.isAuthenticated();
    const user = auth.getUser();

    const handleSmoothScroll = (e, targetId) => {
        e.preventDefault();
        const element = document.getElementById(targetId);
        if (element) {
            const yOffset = -70;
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
        <header className="w-full px-4 sm:px-6 md:px-10 pt-5 md:pt-7 pb-3 flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto">
            {/* Logo Brand */}
            <div className="flex items-center justify-center shrink-0">
                <a href="/" className="inline-block transition-transform hover:scale-105">
                    <img
                        src="/Assets/LOGO.png"
                        alt="Mind Metrics Logo"
                        className="h-14 sm:h-16 md:h-18 lg:h-20 w-auto object-contain drop-shadow-md max-w-full"
                    />
                </a>
            </div>

            {/* Navigation Pill */}
            <nav className="border border-black/70 rounded-full px-5 sm:px-7 md:px-8 py-2.5 sm:py-3 flex items-center gap-4 sm:gap-6 md:gap-7 bg-white/60 backdrop-blur-md shadow-sm shrink-0">
                <a
                    href="#disc"
                    onClick={(e) => handleSmoothScroll(e, 'disc')}
                    className="font-extrabold text-[#0f2942] tracking-wider text-sm sm:text-base md:text-lg hover:text-[#398FA7] transition-colors"
                >
                    DISC
                </a>
                <a
                    href="#alur"
                    onClick={(e) => handleSmoothScroll(e, 'alur')}
                    className="font-extrabold text-[#0f2942] tracking-wider text-sm sm:text-base md:text-lg hover:text-[#398FA7] transition-colors"
                >
                    ALUR
                </a>

                {isAuthenticated ? (
                    <a
                        href={user?.role === 'admin' ? '/admin/dashboard' : '/peserta/dashboard'}
                        onClick={handleDashboardClick}
                        className="bg-gradient-to-r from-[#65cdf0] via-[#89e1f8] to-[#c6f3fd] text-[#072435] font-extrabold tracking-wider text-xs sm:text-sm md:text-base px-5 sm:px-6 md:px-7 py-2 sm:py-2.5 rounded-full shadow-[0_3px_10px_rgba(72,192,235,0.35)] hover:shadow-[0_4px_14px_rgba(72,192,235,0.5)] hover:scale-[1.03] active:scale-95 transition-all duration-200 inline-block text-center whitespace-nowrap"
                    >
                        DASHBOARD
                    </a>
                ) : (
                    <a
                        href="/login"
                        className="bg-gradient-to-r from-[#65cdf0] via-[#89e1f8] to-[#c6f3fd] text-[#072435] font-extrabold tracking-wider text-xs sm:text-sm md:text-base px-5 sm:px-6 md:px-7 py-2 sm:py-2.5 rounded-full shadow-[0_3px_10px_rgba(72,192,235,0.35)] hover:shadow-[0_4px_14px_rgba(72,192,235,0.5)] hover:scale-[1.03] active:scale-95 transition-all duration-200 inline-block text-center whitespace-nowrap"
                    >
                        MASUK
                    </a>
                )}
            </nav>
        </header>
    );
}
