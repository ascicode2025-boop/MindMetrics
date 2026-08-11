import React, { useState } from 'react';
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
            {showLogoutModal && (
                <div style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(15, 23, 42, 0.45)',
                    backdropFilter: 'blur(4px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 9999,
                    animation: 'adminModalFadeIn 0.2s ease',
                }}>
                    <div style={{
                        backgroundColor: '#ffffff',
                        borderRadius: '24px',
                        width: '340px',
                        maxWidth: '90%',
                        padding: '32px 28px 26px',
                        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
                        fontFamily: "'Montserrat', sans-serif",
                        animation: 'adminModalSlideUp 0.25s ease',
                    }}>
                        <p style={{
                            fontSize: '1.15rem',
                            fontWeight: 800,
                            color: '#0c233e',
                            margin: '0 0 24px',
                            textAlign: 'left',
                            lineHeight: 1.35,
                        }}>
                            Yakin ingin keluar dari sistem?
                        </p>

                        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-start' }}>
                            {/* Tidak */}
                            <button
                                type="button"
                                onClick={() => setShowLogoutModal(false)}
                                style={{
                                    backgroundColor: '#d4d4d4',
                                    color: '#333333',
                                    border: 'none',
                                    borderRadius: '9999px',
                                    padding: '9px 28px',
                                    fontSize: '0.95rem',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    transition: 'background 0.2s',
                                }}
                                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#bebebe'}
                                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#d4d4d4'}
                            >
                                Tidak
                            </button>

                            {/* Ya */}
                            <button
                                type="button"
                                onClick={() => {
                                    setShowLogoutModal(false);
                                    handleLogout();
                                }}
                                style={{
                                    background: 'linear-gradient(135deg, #4caac4 0%, #257393 100%)',
                                    color: '#ffffff',
                                    border: 'none',
                                    borderRadius: '9999px',
                                    padding: '9px 32px',
                                    fontSize: '0.95rem',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    boxShadow: '0 4px 14px rgba(37, 115, 147, 0.3)',
                                    transition: 'opacity 0.2s',
                                }}
                                onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
                                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                            >
                                Ya
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
