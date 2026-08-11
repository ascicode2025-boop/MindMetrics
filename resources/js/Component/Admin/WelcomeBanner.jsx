import React from 'react';
import '../../../css/Admin/WelcomeBanner.css';

export default function WelcomeBanner({ name = 'Admin', imageSrc = '/Assets/iconAdminDashboard.png' }) {
    return (
        <div className="admin-welcome-banner">
            <div className="admin-welcome-content">
                <h1 className="admin-welcome-title">
                    Jumpa Lagi, {name}! <span className="admin-welcome-wave">👋</span>
                </h1>
                <p className="admin-welcome-subtitle">
                    Pantau perkembangan asesmen peserta hari ini.
                </p>
            </div>
            <div className="admin-welcome-illustration">
                <img
                    src={imageSrc}
                    alt="Admin Illustration"
                    className="admin-welcome-img"
                />
            </div>
        </div>
    );
}
