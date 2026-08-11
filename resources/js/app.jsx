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
import PengerjaanSoal   from './Pages/Peserta/PengerjaanSoal';
import HasilTest       from './Pages/Peserta/HasilTest';
import HasilPdf        from './Pages/Peserta/HasilPdf';
import DaftarHasil     from './Pages/Peserta/DaftarHasil';
import ProfilPeserta   from './Pages/Peserta/ProfilPeserta';
import Pdf             from './Component/Peserta/Pdf';
import { auth } from './services/api';

// Daftar route yang butuh auth
const PROTECTED_PESERTA = ['/peserta/dashboard', '/peserta/tes', '/peserta/hasil-tes', '/peserta/hasil-pdf', '/peserta/daftar-hasil', '/peserta/profil'];
const PROTECTED_ADMIN   = ['/admin/dashboard', '/admin/peserta', '/admin/hasil-pdf'];
// Route yang tidak boleh diakses saat sudah login
const GUEST_ONLY = ['/login', '/register'];

function App() {
    const [currentPath, setCurrentPath] = useState(window.location.pathname);
    const [pageData, setPageData]       = useState({});

    useEffect(() => {
        const handlePopState = () => setCurrentPath(window.location.pathname);
        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    // ─── navigate helper ─────────────────────────────────────────────────────
    const onNavigate = (path, data = {}) => {
        setPageData(data);
        window.history.pushState({}, '', path);
        setCurrentPath(path);
    };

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

    // ─── Guard: sudah login → jangan tampilkan login/register/landing ─────────
    if (isAuthenticated && (GUEST_ONLY.includes(currentPath) || currentPath === '/')) {
        if (user?.role === 'admin') {
            if (!PROTECTED_ADMIN.includes(currentPath)) {
                window.history.replaceState({}, '', '/admin/dashboard');
            }
            if (currentPath === '/admin/peserta') return <DaftarPeserta onNavigate={onNavigate} />;
            if (currentPath === '/admin/hasil-pdf') return <AdminHasilPdf pageData={pageData} onNavigate={onNavigate} />;
            return <AdminDashboard onNavigate={onNavigate} />;
        } else {
            if (!PROTECTED_PESERTA.includes(currentPath)) {
                window.history.replaceState({}, '', '/peserta/dashboard');
            }
            if (currentPath === '/peserta/tes') return <PengerjaanSoal onNavigate={onNavigate} />;
            if (currentPath === '/peserta/hasil-tes') return <HasilTest onNavigate={onNavigate} />;
            if (currentPath === '/peserta/hasil-pdf') return <HasilPdf onNavigate={onNavigate} />;
            if (currentPath === '/peserta/profil') return <ProfilPeserta onNavigate={onNavigate} />;
            return <PesertaDashboard onNavigate={onNavigate} />;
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
            return <PesertaDashboard onNavigate={onNavigate} />;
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
        default:
            return <LandingPage />;
    }
}

createRoot(document.getElementById('app')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
