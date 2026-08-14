import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { auth, authApi } from '../../services/api';
import '../../../css/Admin/Sidebar.css';

export default function Sidebar({
    currentPath = '/admin/dashboard',
    activeTab = 'dasbor',
    onNavigate,
    isMobileOpen = false,
    setIsMobileOpen = () => {}
}) {
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    const handleLogout = async () => {
        try {
            await authApi.logout();
        } catch (e) {
            // Ignore API error and clear local auth
        }
        auth.logout();
        if (onNavigate) {
            onNavigate('/login');
        } else {
            window.location.href = '/login';
        }
    };

    const handleNavClick = (path, tabName) => {
        if (setIsMobileOpen) {
            setIsMobileOpen(false);
        }
        if (onNavigate) {
            onNavigate(path, { tab: tabName });
        } else {
            window.location.pathname = path;
        }
    };

    // Evaluate active status based on activeTab or currentPath
    const isDasborActive = activeTab === 'dasbor' || currentPath === '/admin/dashboard' || currentPath === '/admin';
    const isPesertaActive = activeTab === 'peserta' || currentPath === '/admin/peserta';
    const isProfilActive = activeTab === 'profil' || currentPath === '/admin/profil';

    return (
        <>
            {/* Mobile Backdrop Overlay */}
            {isMobileOpen && (
                <div
                    className="admin-sidebar-overlay"
                    onClick={() => setIsMobileOpen(false)}
                    aria-label="Close sidebar overlay"
                />
            )}

            <aside className={`admin-sidebar-card ${isMobileOpen ? 'mobile-open' : ''}`}>
                {/* Mobile Close Button */}
                <button
                    type="button"
                    className="admin-sidebar-close-btn"
                    onClick={() => setIsMobileOpen(false)}
                    aria-label="Tutup sidebar"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>

                {/* Logo & Title */}
                <div className="admin-sidebar-brand">
                    <img src="/Assets/LOGO.png" alt="Mind Metrics Logo" className="admin-sidebar-logo-img" />
                    <h2 className="admin-sidebar-logo-text">Mind Metrics</h2>
                </div>

                {/* Main Navigation */}
                <div className="admin-sidebar-nav-container">
                    <div className="admin-sidebar-section-label">Monitoring</div>

                    <nav className="admin-sidebar-nav-list">
                        {/* Dasbor Menu Item */}
                        <button
                            type="button"
                            className={`admin-sidebar-item ${isDasborActive ? 'active' : ''}`}
                            onClick={() => handleNavClick('/admin/dashboard', 'dasbor')}
                        >
                            <span className="admin-sidebar-icon-wrapper">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="3" width="8" height="8" rx="2" />
                                    <rect x="13" y="3" width="8" height="8" rx="2" />
                                    <rect x="3" y="13" width="8" height="8" rx="2" />
                                    <rect x="13" y="13" width="8" height="8" rx="2" />
                                    <circle cx="7" cy="7" r="1.2" fill="currentColor" />
                                </svg>
                            </span>
                            <span className="admin-sidebar-item-text">Dasbor</span>
                        </button>

                        {/* Peserta Menu Item */}
                        <button
                            type="button"
                            className={`admin-sidebar-item ${isPesertaActive ? 'active' : ''}`}
                            onClick={() => handleNavClick('/admin/peserta', 'peserta')}
                        >
                            <span className="admin-sidebar-icon-wrapper">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M22 21v-2a4 4 0 0 1-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                            </span>
                            <span className="admin-sidebar-item-text">Peserta</span>
                        </button>

                        {/* Profil Saya Menu Item */}
                        <button
                            type="button"
                            className={`admin-sidebar-item ${isProfilActive ? 'active' : ''}`}
                            onClick={() => handleNavClick('/admin/profil', 'profil')}
                        >
                            <span className="admin-sidebar-icon-wrapper">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </span>
                            <span className="admin-sidebar-item-text">Profil Saya</span>
                        </button>
                    </nav>
                </div>

                {/* Footer Logout Section */}
                <div className="admin-sidebar-footer">
                    <button
                        type="button"
                        className="admin-sidebar-item logout-item"
                        onClick={() => setShowLogoutModal(true)}
                    >
                        <span className="admin-sidebar-icon-wrapper">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                <polyline points="16 17 21 12 16 7" />
                                <line x1="21" y1="12" x2="9" y2="12" />
                            </svg>
                        </span>
                        <span className="admin-sidebar-item-text">Keluar</span>
                    </button>
                </div>
            </aside>

            {/* Modal Konfirmasi Logout Admin */}
            <AnimatePresence>
                {showLogoutModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-[#071626]/70 backdrop-blur-md z-[9999] flex items-center justify-center p-4 sm:p-6"
                        onClick={() => setShowLogoutModal(false)}
                        style={{ position: 'fixed', inset: 0 }}
                    >
                        <motion.div
                            initial={{ scale: 0.85, y: 20, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.85, y: 20, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 340, damping: 25 }}
                            className="bg-white rounded-3xl max-w-sm w-full p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-slate-100 relative overflow-hidden flex flex-col items-center text-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Background Soft Glow */}
                            <div className="absolute -top-16 -right-16 w-36 h-36 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

                            {/* Top Close Button */}
                            <button
                                type="button"
                                onClick={() => setShowLogoutModal(false)}
                                className="absolute top-4 right-4 w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center font-bold text-xs transition-colors cursor-pointer"
                                title="Tutup"
                            >
                                ✕
                            </button>

                            {/* MetricBot Mascot */}
                            <motion.div 
                                initial={{ y: 15, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                                className="w-24 h-24 mb-4 mt-2 overflow-hidden rounded-full border-4 border-slate-50 shadow-md bg-slate-50"
                            >
                                <img 
                                    src="/Assets/mascot_metricbot.jpg" 
                                    alt="MetricBot" 
                                    className="w-full h-full object-cover object-top"
                                />
                            </motion.div>

                            <h3 className="font-extrabold text-slate-900 text-lg leading-snug mb-2">
                                Yakin ingin keluar?
                            </h3>
                            <p className="text-xs text-slate-500 font-medium leading-relaxed mb-6 max-w-[260px]">
                                Sesi Anda sebagai Administrator akan berakhir. Anda harus masuk kembali untuk mengakses dashboard.
                            </p>

                            {/* Action Buttons */}
                            <div className="flex items-center justify-center gap-3 w-full">
                                <button
                                    type="button"
                                    onClick={() => setShowLogoutModal(false)}
                                    className="flex-1 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-full transition-all cursor-pointer border border-slate-200/80 active:scale-95"
                                >
                                    Tidak
                                </button>
                                <motion.button
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    type="button"
                                    onClick={() => {
                                        setShowLogoutModal(false);
                                        handleLogout();
                                    }}
                                    className="flex-1 py-2.5 px-4 bg-gradient-to-r from-[#4caac4] to-[#257393] hover:from-[#3a8fa7] hover:to-[#1a5a75] text-white text-xs font-extrabold rounded-full shadow-md transition-all cursor-pointer flex items-center justify-center"
                                >
                                    Ya, Keluar
                                </motion.button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
