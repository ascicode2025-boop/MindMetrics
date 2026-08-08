import React from 'react';
import '../../css/Register.css';
import '../../css/Dashboard.css';
import Footer from '../Component/Footer';
import { auth, authApi } from '../services/api';

export default function AdminDashboard({ onNavigate }) {
    const user = auth.getUser();

    const handleLogout = async () => {
        try {
            await authApi.logout();
        } catch (e) {
            // ignore — tetap logout lokal
        }
        auth.logout();
        onNavigate('/login');
    };

    return (
        <div className="auth-page-bg">
            <main className="auth-card-wrapper">
                {/* Badge */}
                <div className="auth-badge-container">
                    <div className="auth-badge">
                        <img src="/Assets/LOGO.png" alt="Mind Metrics Logo" className="auth-badge-logo" />
                        <span className="auth-badge-title">Mind Metrics</span>
                    </div>
                </div>

                {/* Card */}
                <div className="dashboard-card">
                    <div className="dashboard-header">
                        <div>
                            <h1 className="dashboard-title">Admin Panel</h1>
                            <p className="dashboard-greeting">Halo, {user?.name || 'Admin'}!</p>
                        </div>
                        <button onClick={handleLogout} className="dashboard-logout-btn">
                            Keluar
                        </button>
                    </div>

                    <div className="dashboard-content">
                        <div className="dashboard-info-card">
                            <div className="dashboard-info-icon">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#398FA7" strokeWidth="1.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <h3 className="dashboard-info-title">Kelola Peserta</h3>
                            <p className="dashboard-info-desc">
                                Lihat dan kelola data peserta tes DISC.
                                Fitur ini akan segera tersedia!
                            </p>
                            <div className="dashboard-coming-soon">Segera Hadir</div>
                        </div>

                        <div className="dashboard-info-card">
                            <div className="dashboard-info-icon">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#398FA7" strokeWidth="1.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                            </div>
                            <h3 className="dashboard-info-title">Hasil Tes</h3>
                            <p className="dashboard-info-desc">
                                Lihat hasil tes DISC seluruh peserta.
                                Fitur ini akan segera tersedia!
                            </p>
                            <div className="dashboard-coming-soon">Segera Hadir</div>
                        </div>

                        <div className="dashboard-info-card">
                            <div className="dashboard-info-icon">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#398FA7" strokeWidth="1.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                            <h3 className="dashboard-info-title">Profil Admin</h3>
                            <p className="dashboard-info-desc">
                                Email: {user?.email || '-'}
                            </p>
                            <p className="dashboard-info-desc">
                                Role: Administrator
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
