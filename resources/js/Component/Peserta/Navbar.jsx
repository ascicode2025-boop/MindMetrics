import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../../../css/Peserta/Navbar.css';
import { auth, authApi } from '../../services/api';
import CommandPaletteModal from './CommandPaletteModal';

export default function Navbar({ activeTab = 'dasbor', onTabChange, onNavigate, onSearch, onOpenModal }) {
    const [searchQuery, setSearchQuery]         = useState('');
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [showCmdPalette, setShowCmdPalette]   = useState(false);
    const [user, setUser]                       = useState(auth.getUser());

    useEffect(() => {
        // Sync freshest user data (including avatar) from server on mount
        const syncUser = async () => {
            try {
                if (auth.isAuthenticated()) {
                    const res = await authApi.me();
                    if (res.data?.user) {
                        const freshUser = auth.updateUser(res.data.user);
                        setUser(freshUser);
                    }
                }
            } catch (err) {
                // Ignore API sync errors
            }
        };

        syncUser();

        const handleUserUpdated = () => {
            setUser(auth.getUser());
        };
        window.addEventListener('auth_user_updated', handleUserUpdated);

        // Global keybinding Ctrl + K or Cmd + K for Command Palette
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setShowCmdPalette((prev) => !prev);
            }
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('auth_user_updated', handleUserUpdated);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const handleSearchChange = (e) => {
        const val = e.target.value;
        setSearchQuery(val);
        if (onSearch) {
            onSearch(val);
        }
    };

    const handleLogout = async () => {
        try {
            await authApi.logout();
        } catch (e) {
            // Ignore API failure, proceed with local logout
        }
        auth.logout();
        if (onNavigate) {
            onNavigate('/login');
        } else {
            window.location.href = '/login';
        }
    };

    const handleTabClick = (tabName, path) => {
        if (onTabChange) {
            onTabChange(tabName);
        }
        if (onNavigate && path) {
            onNavigate(path);
        }
    };

    return (
        <>
            <header className="peserta-navbar-container">
                {/* Left: Brand Logo & Title */}
                <a 
                    href="/peserta/dashboard" 
                    className="peserta-navbar-brand"
                    onClick={(e) => {
                        e.preventDefault();
                        handleTabClick('dasbor', '/peserta/dashboard');
                    }}
                >
                    <img 
                        src="/Assets/LOGO.png" 
                        alt="Mind Metrics Logo" 
                        className="peserta-navbar-logo" 
                    />
                </a>

                {/* Center: Navigation Pills */}
                <nav className="peserta-navbar-nav">
                    {/* Dasbor Pill */}
                    <button
                        type="button"
                        className={`peserta-nav-pill ${activeTab === 'dasbor' ? 'active' : 'inactive'}`}
                        onClick={() => handleTabClick('dasbor', '/peserta/dashboard')}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                            <path fillRule="evenodd" clipRule="evenodd" d="M4.825 11H8.205C8.326 11 8.525 11 8.707 11.016C8.932 11.036 9.316 11.092 9.722 11.319C10.1244 11.5443 10.4567 11.8766 10.682 12.279C10.908 12.684 10.964 13.068 10.984 13.293C11.001 13.476 11 13.674 11 13.795V19.205C11 19.326 11 19.525 10.984 19.707C10.964 19.932 10.909 20.316 10.681 20.722C10.4557 21.1244 10.1234 21.4567 9.721 21.682C9.40842 21.8539 9.06267 21.9568 8.707 21.984C8.524 22 8.326 22 8.205 22H4.795C4.675 22 4.475 22 4.293 21.984C3.93725 21.9565 3.5915 21.8532 3.279 21.681C2.87657 21.4557 2.54432 21.1234 2.319 20.721C2.1468 20.4085 2.04348 20.0627 2.016 19.707C2 19.524 2 19.326 2 19.205V13.795C2 13.675 2 13.475 2.016 13.293C2.036 13.068 2.092 12.684 2.319 12.279C2.54432 11.8766 2.87657 11.5443 3.279 11.319C3.5915 11.1468 3.93725 11.0435 4.293 11.016C4.476 11 4.674 11 4.795 11H4.825ZM4.064 13.256C4 13.37 4 13.52 4 13.826V19.176C4 19.479 4 19.631 4.064 19.744C4.10906 19.8245 4.17551 19.8909 4.256 19.936C4.37 20 4.521 20 4.825 20H8.175C8.479 20 8.631 20 8.745 19.936C8.82512 19.8908 8.89121 19.8244 8.936 19.744C9 19.631 9 19.48 9 19.175V13.825C9 13.521 9 13.37 8.936 13.255C8.89079 13.1749 8.82435 13.1088 8.744 13.064C8.631 13 8.48 13 8.175 13H4.825C4.521 13 4.37 13 4.255 13.064C4.17488 13.1092 4.10879 13.1756 4.064 13.256ZM4.825 2H8.205C8.326 2 8.525 2 8.707 2.016C8.932 2.036 9.316 2.092 9.722 2.319C10.1244 2.54432 10.4567 2.87657 10.682 3.279C10.908 3.684 10.964 4.068 10.984 4.293C11.001 4.476 11 4.674 11 4.795V7.205C11 7.326 11 7.525 10.984 7.707C10.964 7.932 10.909 8.316 10.681 8.722C10.4557 9.12443 10.1234 9.45668 9.721 9.682C9.40842 9.85386 9.06267 9.95683 8.707 9.984C8.524 10.001 8.326 10 8.205 10H4.795C4.675 10 4.475 10 4.293 9.984C3.93725 9.95652 3.5915 9.8532 3.279 9.681C2.87657 9.45568 2.54432 9.12343 2.319 8.721C2.1468 8.4085 2.04348 8.06275 2.016 7.707C2 7.524 2 7.326 2 7.205V4.795C2 4.675 2 4.475 2.016 4.293C2.036 4.068 2.092 3.684 2.319 3.279C2.54432 2.87657 2.87657 2.54432 3.279 2.319C3.5915 2.1468 3.93725 2.04348 4.293 2.016C4.476 2 4.674 2 4.795 2H4.825ZM4.064 4.256C4 4.37 4 4.52 4 4.825V7.175C4 7.479 4 7.631 4.064 7.745C4.10921 7.82512 4.17565 7.89121 4.256 7.936C4.37 8 4.52 8 4.825 8H8.175C8.479 8 8.631 8 8.745 7.936C8.82512 7.89079 8.89121 7.82435 8.936 7.744C9 7.631 9 7.48 9 7.175V4.825C9 4.521 9 4.37 8.936 4.255C8.89079 4.17488 8.82435 4.10879 8.744 4.064C8.631 4 8.48 4 8.175 4H4.825C4.521 4 4.37 4 4.255 4.064C4.17488 4.10921 4.10879 4.17565 4.064 4.256ZM15.825 13H19.205C19.326 13 19.525 13 19.707 12.984C19.932 12.964 20.316 12.909 20.722 12.681C21.1244 12.4557 21.4567 12.1234 21.682 11.721C21.909 11.316 21.964 10.932 21.984 10.707C22 10.524 22 10.326 22 10.205V4.795C22 4.675 22 4.475 21.984 4.293C21.9565 3.93725 21.8532 3.5915 21.681 3.279C21.4557 2.87657 21.1234 2.54432 20.721 2.319C20.4085 2.1468 20.0627 2.04348 19.707 2.016C19.524 2 19.326 2 19.205 2H15.795C15.675 2 15.475 2 15.293 2.016C15.068 2.036 14.684 2.092 14.279 2.319C13.8766 2.54432 13.5443 2.87657 13.319 3.279C13.1468 3.5915 13.0435 3.93725 13.016 4.293C13 4.476 13 4.674 13 4.795V10.205C13 10.326 13 10.525 13.016 10.707C13.036 10.932 13.092 11.316 13.319 11.722C13.5443 12.1244 13.8766 12.4567 14.279 12.682C14.684 12.908 15.068 12.964 15.293 12.984C15.476 13.001 15.674 13 15.795 13H15.825ZM15.064 10.744C15 10.63 15 10.48 15 10.175V4.825C15 4.521 15 4.37 15.064 4.255C15.1092 4.17488 15.1756 4.10879 15.256 4.064C15.37 4 15.52 4 15.826 4H19.176C19.479 4 19.631 4 19.744 4.064C19.8245 4.10906 19.8909 4.17551 19.936 4.256C20 4.37 20 4.521 20 4.825V10.175C20 10.479 20 10.63 19.936 10.745C19.8908 10.8251 19.8244 10.8912 19.744 10.936C19.631 11 19.479 11 19.175 11H15.825C15.521 11 15.37 11 15.255 10.936C15.1749 10.8908 15.1088 10.8244 15.064 10.744ZM15.825 22H19.205C19.326 22 19.525 22 19.707 21.984C19.932 21.964 20.316 21.908 20.722 21.681C21.1244 21.4557 21.4567 21.1234 21.682 20.721C21.909 20.316 21.964 19.932 21.984 19.707C22 19.524 22 19.326 22 19.205V16.795C22 16.675 22 16.475 21.984 16.293C21.9565 15.9372 21.8532 15.5915 21.681 15.279C21.4557 14.8766 21.1234 14.5443 20.721 14.319C20.4085 14.1468 20.0627 14.0435 19.707 14.016C19.524 14 19.326 14 19.205 14H15.795C15.675 14 15.475 14 15.293 14.016C15.068 14.036 14.684 14.092 14.279 14.319C13.8766 14.5443 13.5443 14.8766 13.319 15.279C13.1468 15.5915 13.0435 15.9372 13.016 16.293C13 16.476 13 16.674 13 16.795V19.205C13 19.326 13 19.525 13.016 19.707C13.036 19.932 13.092 20.316 13.319 20.722C13.5443 21.1244 13.8766 21.4567 14.279 21.682C14.684 21.909 15.068 21.964 15.293 21.984C15.476 22 15.674 22 15.795 22H15.825ZM15.064 19.744C15 19.631 15 19.48 15 19.175V16.825C15 16.521 15 16.37 15.064 16.255C15.1092 16.1749 15.1756 16.1088 15.256 16.064C15.37 16 15.521 16 15.826 16H19.176C19.479 16 19.631 16 19.744 16.064C19.824 16.109 19.891 16.175 19.936 16.256C20 16.37 20 16.521 20 16.826V19.176C20 19.479 20 19.631 19.936 19.744C19.8909 19.8245 19.8245 19.8909 19.744 19.936C19.631 20 19.479 20 19.175 20H15.825C15.521 20 15.37 20 15.255 19.936C15.1749 19.8908 15.1088 19.8244 15.064 19.744Z" fill="currentColor"/>
                        </svg>
                        <span>Dasbor</span>
                    </button>

                    {/* Hasil Tes Pill */}
                    <button
                        type="button"
                        className={`peserta-nav-pill ${activeTab === 'hasil-tes' ? 'active' : 'inactive'}`}
                        onClick={() => handleTabClick('hasil-tes', '/peserta/daftar-hasil')}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                            <path d="M2.5 14H8.126C8.34844 14.8582 8.84957 15.6183 9.55074 16.1609C10.2519 16.7035 11.1134 16.9979 12 16.9979C12.8866 16.9979 13.7481 16.7035 14.4493 16.1609C15.1504 15.6183 15.6516 14.8582 15.874 14H21.5M6.501 3.5L5.001 2M17.499 3.5L18.999 2M12 3V1M22 21H2V14L6 7H18L22 14V21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
                        </svg>
                        <span>Hasil Tes</span>
                    </button>
                </nav>

                {/* Right: Search & Profile & Logout */}
                <div className="peserta-navbar-right">
                    {/* Command Palette Quick Trigger Button */}
                    <button
                        type="button"
                        onClick={() => setShowCmdPalette(true)}
                        className="peserta-search-box flex items-center justify-between gap-2 px-3 py-1.5 cursor-pointer hover:border-[#257393]/50 transition-all group"
                        title="Perintah Cepat (Ctrl + K)"
                    >
                        <div className="flex items-center gap-2 text-slate-400 group-hover:text-[#257393] transition-colors">
                            <svg className="peserta-search-icon shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <span className="text-xs font-bold hidden sm:inline text-slate-400 group-hover:text-slate-700">Perintah cepat...</span>
                        </div>
                        <span className="text-[10px] font-extrabold text-slate-400 group-hover:text-[#257393] bg-slate-100 group-hover:bg-cyan-50 px-1.5 py-0.5 rounded border border-slate-200 group-hover:border-cyan-200 transition-all shrink-0">
                            Ctrl K
                        </span>
                    </button>

                    {/* Profile User Icon / Avatar Badge with Cyan Gradient Ring */}
                    <button 
                        type="button" 
                        className="peserta-action-btn overflow-hidden p-[2.5px] border-none bg-gradient-to-r from-[#4caac4] to-[#257393] flex items-center justify-center rounded-full transition-all cursor-pointer shadow-sm hover:scale-105 hover:shadow-md"
                        title={`Profil (${user?.name || 'Peserta'})`}
                        onClick={() => handleTabClick('profil', '/peserta/profil')}
                    >
                        <div className="w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center">
                            {user?.avatar ? (
                                <img 
                                    src={user.avatar} 
                                    alt={user.name || 'Peserta'} 
                                    className="w-full h-full object-cover" 
                                />
                            ) : (
                                <span className="font-extrabold text-xs text-[#257393] uppercase">
                                    {user?.name ? user.name.charAt(0).toUpperCase() : 'P'}
                                </span>
                            )}
                        </div>
                    </button>

                    {/* Logout Icon */}
                    <button 
                        type="button" 
                        className="peserta-action-btn logout" 
                        title="Keluar"
                        onClick={() => setShowLogoutModal(true)}
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                    </button>
                </div>
            </header>

            {/* ── Modal Konfirmasi Logout Presisi & Indah ── */}
            <AnimatePresence>
                {showLogoutModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-[#071626]/70 backdrop-blur-md z-[9999] flex items-center justify-center p-4 sm:p-6"
                        onClick={() => setShowLogoutModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.85, y: 20, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.85, y: 20, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 340, damping: 25 }}
                            className="bg-white rounded-3xl max-w-sm w-full p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-slate-100 relative overflow-hidden flex flex-col items-center text-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Background Soft Red Glow Gradient */}
                            <div className="absolute -top-16 -right-16 w-36 h-36 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />

                            {/* Top Close Button */}
                            <button
                                type="button"
                                onClick={() => setShowLogoutModal(false)}
                                className="absolute top-4 right-4 w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center font-bold text-xs transition-colors cursor-pointer"
                                title="Tutup"
                            >
                                ✕
                            </button>

                            {/* Glowing Red Warning Icon Box */}
                            <motion.div 
                                initial={{ scale: 0.7, rotate: -10 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ type: "spring", stiffness: 350, damping: 20 }}
                                className="w-16 h-16 rounded-2xl bg-rose-50 border-2 border-rose-100 text-rose-500 flex items-center justify-center mb-4 shadow-sm relative shrink-0"
                            >
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                    <polyline points="16 17 21 12 16 7" />
                                    <line x1="21" y1="12" x2="9" y2="12" />
                                </svg>
                                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 rounded-full border-2 border-white animate-ping"></span>
                                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 rounded-full border-2 border-white"></span>
                            </motion.div>

                            {/* Title & Body Description */}
                            <h3 className="font-extrabold text-slate-900 text-lg leading-snug mb-1">
                                Konfirmasi Sesi Keluar
                            </h3>
                            <p className="text-xs text-slate-500 font-medium leading-relaxed mb-6 max-w-[260px]">
                                Apakah Anda yakin ingin keluar dari <span className="font-bold text-slate-700">MindMetrics</span>? Anda harus masuk kembali untuk melanjutkan tes.
                            </p>

                            {/* Action Buttons Row */}
                            <div className="flex items-center justify-center gap-3 w-full">
                                {/* Batal Button */}
                                <button
                                    type="button"
                                    onClick={() => setShowLogoutModal(false)}
                                    className="flex-1 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-full transition-all cursor-pointer border border-slate-200/80 active:scale-95"
                                >
                                    Batal
                                </button>

                                {/* Ya, Keluar Button */}
                                <motion.button
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    type="button"
                                    onClick={() => {
                                        setShowLogoutModal(false);
                                        handleLogout();
                                    }}
                                    className="flex-1 py-2.5 px-4 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white text-xs font-extrabold rounded-full shadow-md hover:shadow-rose-500/25 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                                >
                                    <span>Ya, Keluar</span>
                                    <span>➔</span>
                                </motion.button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Command Palette Modal */}
            <CommandPaletteModal
                isOpen={showCmdPalette}
                onClose={() => setShowCmdPalette(false)}
                onNavigate={onNavigate}
                onOpenModal={onOpenModal}
            />

            <style>{`
                @keyframes navFadeIn  { from { opacity:0 } to { opacity:1 } }
                @keyframes navSlideUp { from { transform:translateY(20px);opacity:0 } to { transform:translateY(0);opacity:1 } }
            `}</style>
        </>
    );
}
