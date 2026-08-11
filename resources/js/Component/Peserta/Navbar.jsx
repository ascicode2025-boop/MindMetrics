import React, { useState } from 'react';
import '../../../css/Peserta/Navbar.css';
import { auth, authApi } from '../../services/api';

export default function Navbar({ activeTab = 'dasbor', onTabChange, onNavigate, onSearch }) {
    const [searchQuery, setSearchQuery]         = useState('');
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const user = auth.getUser();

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
                    {/* Search Bar */}
                    <div className="peserta-search-box">
                        <svg className="peserta-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input 
                            type="text" 
                            className="peserta-search-input" 
                            placeholder="Cari..." 
                            value={searchQuery}
                            onChange={handleSearchChange}
                        />
                    </div>

                    {/* Profile User Icon */}
                    <button 
                        type="button" 
                        className="peserta-action-btn"
                        title={`Profil (${user?.name || 'Peserta'})`}
                        onClick={() => handleTabClick('profil', '/peserta/profil')}
                    >
                        <svg width="24" height="24" viewBox="0 0 43 43" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                            <path d="M42.7495 21.3748C42.7495 9.59727 33.1523 0 21.3748 0C9.59727 0 0 9.59727 0 21.3748C0 27.5734 2.67185 33.1523 6.90405 37.0638C6.90405 37.0852 6.90405 37.0852 6.88267 37.1066C7.09642 37.3203 7.35292 37.4913 7.56667 37.6837C7.69492 37.7906 7.80179 37.8975 7.93004 37.983C8.31478 38.3036 8.74228 38.6028 9.1484 38.9021L9.57589 39.2013C9.98201 39.4792 10.4095 39.7357 10.8584 39.9708C11.008 40.0563 11.179 40.1632 11.3286 40.2487C11.7561 40.4838 12.205 40.6975 12.6752 40.8899C12.8462 40.9754 13.0172 41.0609 13.1882 41.125C13.6585 41.3174 14.1287 41.4884 14.599 41.638C14.77 41.7022 14.941 41.7663 15.112 41.809C15.625 41.9587 16.1379 42.0869 16.6509 42.2152C16.8006 42.2579 16.9502 42.3007 17.1212 42.322C17.7197 42.4503 18.3182 42.5358 18.938 42.5999C19.0235 42.5999 19.109 42.6213 19.1945 42.6427C19.9213 42.7068 20.648 42.7495 21.3748 42.7495C22.1015 42.7495 22.8282 42.7068 23.5336 42.6427C23.6191 42.6427 23.7046 42.6213 23.7901 42.5999C24.41 42.5358 25.0085 42.4503 25.607 42.322C25.7566 42.3007 25.9062 42.2365 26.0772 42.2152C26.5902 42.0869 27.1246 41.98 27.6162 41.809C27.7872 41.7449 27.9582 41.6808 28.1292 41.638C28.5994 41.467 29.0911 41.3174 29.5399 41.125C29.7109 41.0609 29.8819 40.9754 30.0529 40.8899C30.5018 40.6975 30.9507 40.4838 31.3995 40.2487C31.5705 40.1632 31.7201 40.0563 31.8698 39.9708C32.2973 39.7143 32.7248 39.4792 33.1523 39.2013C33.3019 39.1158 33.4301 39.0089 33.5798 38.9021C34.0072 38.6028 34.4134 38.3036 34.7981 37.983C34.9264 37.8761 35.0332 37.7692 35.1615 37.6837C35.3966 37.4913 35.6317 37.299 35.8455 37.1066C35.8455 37.0852 35.8455 37.0852 35.8241 37.0638C40.0777 33.1523 42.7495 27.5734 42.7495 21.3748ZM31.9339 31.998C26.1413 28.1078 16.6509 28.1078 10.8156 31.998C9.87514 32.6179 9.10565 33.3446 8.46441 34.1355C5.09748 30.7418 3.20759 26.1553 3.20621 21.3748C3.20621 11.35 11.35 3.20621 21.3748 3.20621C31.3995 3.20621 39.5433 11.35 39.5433 21.3748C39.5433 26.3337 37.5341 30.8438 34.2851 34.1355C33.6653 33.3446 32.8744 32.6179 31.9339 31.998Z" fill="currentColor"/>
                            <path d="M21.3749 10.5377C16.9503 10.5377 13.3594 14.1287 13.3594 18.5533C13.3594 22.8923 16.758 26.4192 21.268 26.5474H21.6528C23.7277 26.4792 25.6948 25.6071 27.1386 24.1154C28.5824 22.6238 29.3899 20.6293 29.3904 18.5533C29.3904 14.1287 25.7995 10.5377 21.3749 10.5377Z" fill="currentColor"/>
                        </svg>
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

            {/* ── Modal Konfirmasi Logout ── */}
            {showLogoutModal && (
                <div style={{
                    position: 'fixed', inset: 0,
                    background: 'rgba(0,0,0,0.30)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    zIndex: 9999,
                    animation: 'navFadeIn 0.2s ease',
                }}>
                    <div style={{
                        background: '#ffffff',
                        borderRadius: 20,
                        width: 340,
                        padding: '32px 30px 26px',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
                        fontFamily: "'Inter','Outfit',sans-serif",
                        animation: 'navSlideUp 0.25s ease',
                    }}>
                        <p style={{
                            fontSize: '1.15rem', fontWeight: 700,
                            color: '#0c233e', margin: '0 0 26px',
                            textAlign: 'left', lineHeight: 1.35,
                        }}>
                            Yakin ingin keluar dari sistem?
                        </p>

                        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-start' }}>
                            {/* Tidak */}
                            <button
                                type="button"
                                onClick={() => setShowLogoutModal(false)}
                                style={{
                                    background: '#d4d4d4',
                                    color: '#333',
                                    border: 'none',
                                    borderRadius: 999,
                                    padding: '9px 28px',
                                    fontSize: '0.95rem',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    transition: 'background 0.2s',
                                }}
                                onMouseEnter={e => e.currentTarget.style.background = '#bebebe'}
                                onMouseLeave={e => e.currentTarget.style.background = '#d4d4d4'}
                            >
                                Tidak
                            </button>

                            {/* Ya */}
                            <button
                                type="button"
                                onClick={() => { setShowLogoutModal(false); handleLogout(); }}
                                style={{
                                    background: 'linear-gradient(135deg,#4caac4 0%,#257393 100%)',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: 999,
                                    padding: '9px 32px',
                                    fontSize: '0.95rem',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    transition: 'opacity 0.2s',
                                }}
                                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                            >
                                Ya
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes navFadeIn  { from { opacity:0 } to { opacity:1 } }
                @keyframes navSlideUp { from { transform:translateY(20px);opacity:0 } to { transform:translateY(0);opacity:1 } }
            `}</style>
        </>
    );
}
