import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Footer from '../Footer';
import '../../../css/Admin/Sidebar.css';

export default function AdminLayout({ children, currentPath = '/admin/dashboard', activeTab = 'dasbor', onNavigate }) {
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    return (
        <div className="admin-layout-container">
            {/* Mobile Topbar */}
            <header className="admin-mobile-topbar">
                <div className="admin-mobile-brand">
                    <img src="/Assets/LOGO.png" alt="Mind Metrics Logo" className="admin-mobile-logo" />
                    <h1 className="admin-mobile-title">Mind Metrics</h1>
                </div>
                <button
                    type="button"
                    className="admin-mobile-hamburger"
                    onClick={() => setIsMobileOpen(prev => !prev)}
                    aria-label="Buka menu navigasi"
                >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                </button>
            </header>

            {/* Admin Layout Body (Sidebar + Content) */}
            <div className="admin-layout-body">
                <Sidebar
                    currentPath={currentPath}
                    activeTab={activeTab}
                    onNavigate={onNavigate}
                    isMobileOpen={isMobileOpen}
                    setIsMobileOpen={setIsMobileOpen}
                />

                <main className="admin-main-content">
                    {children}
                </main>
            </div>

            {/* Footer at the bottom */}
            <Footer />
        </div>
    );
}
