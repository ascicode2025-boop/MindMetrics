import React from 'react';
import '../../css/Register.css';
import '../../css/Dashboard.css';
import Footer from '../Component/Footer';
import { auth, authApi } from '../services/api';

export default function PesertaDashboard({ onNavigate }) {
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
                            <h1 className="dashboard-title">Dashboard Peserta</h1>
                            <p className="dashboard-greeting">Halo, {user?.name || 'Peserta'}!</p>
                        </div>
                        <button onClick={handleLogout} className="dashboard-logout-btn">
                            Keluar
                        </button>
                    </div>

                    <div className="dashboard-content">
                        <div className="dashboard-info-card">
                            <div className="dashboard-info-icon">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#398FA7" strokeWidth="1.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                                </svg>
                            </div>
                            <h3 className="dashboard-info-title">Tes DISC</h3>
                            <p className="dashboard-info-desc">
                                Temukan kepribadianmu dengan menjawab 24 soal tes DISC.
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
                            <h3 className="dashboard-info-title">Profil Saya</h3>
                            <p className="dashboard-info-desc">
                                Email: {user?.email || '-'}
                            </p>
                            <p className="dashboard-info-desc">
                                Role: Peserta
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
