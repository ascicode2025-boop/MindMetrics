import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

import LandingPage    from './Pages/LandingPage';
import Login          from './Pages/Login';
import Register       from './Pages/Register';
import VerifyOtp      from './Pages/VerifyOtp';
import ForgotPassword from './Pages/ForgotPassword';
import ResetPassword  from './Pages/ResetPassword';
import PesertaDashboard from './Pages/Peserta/PesertaDashboard';
import AdminDashboard   from './Pages/Admin/AdminDashboard';
import DaftarPeserta    from './Pages/Admin/DaftarPeserta';
import AdminHasilPdf    from './Pages/Admin/AdminHasilPdf';
import ProfilAdmin      from './Pages/Admin/ProfilAdmin';
import PengerjaanSoal   from './Pages/Peserta/PengerjaanSoal';
import HasilTest       from './Pages/Peserta/HasilTest';
import HasilPdf        from './Pages/Peserta/HasilPdf';
import DaftarHasil     from './Pages/Peserta/DaftarHasil';
import ProfilPeserta   from './Pages/Peserta/ProfilPeserta';
import Pdf             from './Component/Peserta/Pdf';
import { auth, authApi } from './services/api';

// Daftar route yang butuh auth
const PROTECTED_PESERTA = ['/peserta/dashboard', '/peserta/tes', '/peserta/hasil-tes', '/peserta/hasil-pdf', '/peserta/daftar-hasil', '/peserta/profil'];
const PROTECTED_ADMIN   = ['/admin/dashboard', '/admin/peserta', '/admin/hasil-pdf', '/admin/profil'];
// Route yang tidak boleh diakses saat sudah login
const GUEST_ONLY = ['/login', '/register'];

function App() {
    const [currentPath, setCurrentPath] = useState(window.location.pathname);
    const [pageData, setPageData]       = useState({});
    const [isAuthenticating, setIsAuthenticating] = useState(() => {
        const params = new URLSearchParams(window.location.search);
        return !!params.get('token');
    });

    useEffect(() => {
        const handlePopState = () => setCurrentPath(window.location.pathname);
        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    // Force re-render on session expiry so auth guard redirects to login
    const [, forceUpdate] = useState(0);
    useEffect(() => {
        const handleForceLogout = () => {
            forceUpdate(n => n + 1);
            setCurrentPath('/login');
        };
        window.addEventListener('auth_force_logout', handleForceLogout);
        return () => window.removeEventListener('auth_force_logout', handleForceLogout);
    }, []);

    // Handle token query from Google OAuth redirect directly in App component
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const token  = params.get('token');

        if (token) {
            localStorage.setItem('auth_token', token);
            authApi.me()
                .then(res => {
                    const userObj = res.data.user;
                    auth.saveLogin(token, userObj);
                    const target = userObj.role === 'admin' ? '/admin/dashboard' : '/peserta/dashboard';
                    window.history.replaceState({}, document.title, target);
                    setCurrentPath(target);
                })
                .catch(err => {
                    console.error('Google OAuth token verification failed:', err);
                    auth.logout();
                    window.history.replaceState({}, document.title, '/login?error=google_login_failed');
                    setCurrentPath('/login');
                })
                .finally(() => {
                    setIsAuthenticating(false);
                });
        }
    }, []);

    // ─── navigate helper ─────────────────────────────────────────────────────
    const onNavigate = (path, data = {}) => {
        setPageData(data);
        window.history.pushState({}, '', path);
        const cleanPath = path.split('?')[0];
        setCurrentPath(cleanPath);
    };

    // ─── Loading Screen saat verifikasi Token Google OAuth ─────────────────
    if (isAuthenticating) {
        return (
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #e6f6f9 0%, #f0fafc 100%)',
                fontFamily: "'Geom', 'Plus Jakarta Sans', sans-serif"
            }}>
                <div style={{
                    width: '48px',
                    height: '48px',
                    border: '4px solid rgba(57, 143, 167, 0.2)',
                    borderTopColor: '#398FA7',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                    marginBottom: '16px'
                }} />
                <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                <div style={{ fontSize: '18px', fontWeight: '700', color: '#2C5E6E' }}>
                    Memverifikasi Akun Google...
                </div>
                <div style={{ fontSize: '14px', color: '#5B8291', marginTop: '6px' }}>
                    Mohon tunggu sebentar, mengarahkan ke dashboard
                </div>
            </div>
        );
    }

    // ─── Auth state (evaluasi setiap render) ─────────────────────────────────
    const isAuthenticated = auth.isAuthenticated();
    const user            = auth.getUser();
    const dashPath        = user?.role === 'admin' ? '/admin/dashboard' : '/peserta/dashboard';

    // ─── Guard: halaman protected tanpa login → ke /login ───────────────────
    const needsAuth = PROTECTED_PESERTA.includes(currentPath) || PROTECTED_ADMIN.includes(currentPath);
    if (needsAuth && !isAuthenticated) {
        return <Login onNavigate={onNavigate} />;
    }

    // ─── Guard: salah role ────────────────────────────────────────────────────
    if (PROTECTED_PESERTA.includes(currentPath) && user?.role === 'admin') {
        return <AdminDashboard onNavigate={onNavigate} />;
    }
    if (PROTECTED_ADMIN.includes(currentPath) && user?.role === 'peserta') {
        return <PesertaDashboard onNavigate={onNavigate} />;
    }

    // ─── Guard: sudah login → jangan tampilkan login/register ─────────
    if (isAuthenticated && GUEST_ONLY.includes(currentPath)) {
        if (user?.role === 'admin') {
            if (!PROTECTED_ADMIN.includes(currentPath)) {
                window.history.replaceState({}, '', '/admin/dashboard');
            }
            if (currentPath === '/admin/peserta') return <DaftarPeserta onNavigate={onNavigate} />;
            if (currentPath === '/admin/hasil-pdf') return <AdminHasilPdf pageData={pageData} onNavigate={onNavigate} />;
            if (currentPath === '/admin/profil') return <ProfilAdmin onNavigate={onNavigate} />;
            return <AdminDashboard onNavigate={onNavigate} />;
        } else {
            if (!PROTECTED_PESERTA.includes(currentPath)) {
                window.history.replaceState({}, '', '/peserta/dashboard');
            }
            if (currentPath === '/peserta/tes') return <PengerjaanSoal onNavigate={onNavigate} />;
            if (currentPath === '/peserta/hasil-tes') return <HasilTest onNavigate={onNavigate} />;
            if (currentPath === '/peserta/hasil-pdf') return <HasilPdf onNavigate={onNavigate} />;
            if (currentPath === '/peserta/profil') return <ProfilPeserta onNavigate={onNavigate} />;
            return <PesertaDashboard pageData={pageData} onNavigate={onNavigate} />;
        }
    }

    // ─── Route matching ───────────────────────────────────────────────────────
    switch (currentPath) {
        case '/login':
            return <Login onNavigate={onNavigate} />;
        case '/register':
            return <Register onNavigate={onNavigate} />;
        case '/verify-otp':
            return <VerifyOtp pageData={pageData} onNavigate={onNavigate} />;
        case '/forgot-password':
            return <ForgotPassword onNavigate={onNavigate} />;
        case '/reset-password':
            return <ResetPassword pageData={pageData} onNavigate={onNavigate} />;
        case '/peserta/dashboard':
            return <PesertaDashboard pageData={pageData} onNavigate={onNavigate} />;
        case '/peserta/tes':
            return <PengerjaanSoal onNavigate={onNavigate} />;
        case '/peserta/hasil-tes':
            return <HasilTest onNavigate={onNavigate} />;
        case '/peserta/daftar-hasil':
            return <DaftarHasil onNavigate={onNavigate} />;
        case '/peserta/hasil-pdf':
            return <HasilPdf onNavigate={onNavigate} />;
        case '/peserta/profil':
            return <ProfilPeserta onNavigate={onNavigate} />;
        case '/peserta/pdf':
            return <Pdf />;
        case '/admin/dashboard':
            return <AdminDashboard onNavigate={onNavigate} />;
        case '/admin/peserta':
            return <DaftarPeserta onNavigate={onNavigate} />;
        case '/admin/hasil-pdf':
            return <AdminHasilPdf pageData={pageData} onNavigate={onNavigate} />;
        case '/admin/profil':
            return <ProfilAdmin onNavigate={onNavigate} />;
        default:
            return <LandingPage />;
    }
}

createRoot(document.getElementById('app')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
