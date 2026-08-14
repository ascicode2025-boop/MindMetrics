import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import '../../css/Login.css';
import Footer from '../Component/Footer';
import AuthCharacters from '../Component/AuthCharacters';
import { authApi, auth } from '../services/api';
import Swal from 'sweetalert2';

function GoogleIcon() {
    return (
        <svg className="w-5 h-5 mr-2" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.9c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
            <path fill="none" d="M0 0h48v48H0z"></path>
        </svg>
    );
}

function EyeIcon({ open }) {
    if (open) {
        return (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.573 16.49 16.638 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        );
    }
    return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
        </svg>
    );
}

export default function Login({ onNavigate }) {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [loadingGoogle, setLoadingGoogle] = useState(false);
    const [lockoutCooldown, setLockoutCooldown] = useState(0);
    const [adminPassword, setAdminPassword] = useState(
        () => localStorage.getItem('admin_updated_password') || 'admin123'
    );

    // Sync admin updated password dynamically across focus, storage, and custom events
    useEffect(() => {
        const updatePassFromStorage = () => {
            const latest = localStorage.getItem('admin_updated_password') || 'admin123';
            setAdminPassword(latest);
        };
        updatePassFromStorage();
        const interval = setInterval(updatePassFromStorage, 1000);
        window.addEventListener('admin_password_updated', updatePassFromStorage);
        window.addEventListener('storage', updatePassFromStorage);
        window.addEventListener('focus', updatePassFromStorage);
        return () => {
            clearInterval(interval);
            window.removeEventListener('admin_password_updated', updatePassFromStorage);
            window.removeEventListener('storage', updatePassFromStorage);
            window.removeEventListener('focus', updatePassFromStorage);
        };
    }, []);

    // Countdown timer untuk fitur lockout (rate limiting)
    useEffect(() => {
        if (lockoutCooldown <= 0) return;
        const timer = setInterval(() => {
            setLockoutCooldown((prev) => prev - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [lockoutCooldown]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const navigate = (path) => {
        window.history.pushState({}, '', path);
        window.dispatchEvent(new PopStateEvent('popstate'));
    };

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const token = params.get('token');
        const error = params.get('error');

        if (error) {
            if (error === 'not_registered') {
                Swal.fire({
                    icon: 'warning',
                    title: 'Akun Belum Terdaftar',
                    text: 'Silakan lakukan registrasi terlebih dahulu.',
                    confirmButtonColor: '#398FA7'
                }).then(() => {
                    navigate('/register');
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Login Gagal',
                    text: 'Gagal login menggunakan Google.',
                    confirmButtonColor: '#398FA7'
                });
            }
            window.history.replaceState({}, document.title, window.location.pathname);
        } else if (token) {
            // Save temporary token to allow authApi to attach it in header
            localStorage.setItem('auth_token', token);

            authApi.me().then(res => {
                const user = res.data.user;
                auth.saveLogin(token, user);

                if (user.role === 'admin') {
                    onNavigate('/admin/dashboard');
                } else {
                    onNavigate('/peserta/dashboard');
                }
            }).catch(err => {
                auth.logout();
                Swal.fire({
                    icon: 'error',
                    title: 'Login Gagal',
                    text: 'Gagal mengambil data pengguna.',
                    confirmButtonColor: '#398FA7'
                });
            });

            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }, [onNavigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await authApi.login(formData);
            const { token, user } = res.data;

            auth.saveLogin(token, user);

            // Redirect berdasarkan role
            if (user.role === 'admin') {
                onNavigate('/admin/dashboard');
            } else {
                onNavigate('/peserta/dashboard');
            }
        } catch (err) {
            if (err.response?.status === 429) {
                const remainingSec = err.response?.data?.remaining || 30;
                setLockoutCooldown(remainingSec);
                Swal.fire({
                    icon: 'warning',
                    title: 'Percobaan Login Dibatasi',
                    text: `Terlalu banyak percobaan login berturut-turut demi keamanan. Silakan tunggu ${remainingSec} detik sebelum mencoba lagi.`,
                    confirmButtonColor: '#398FA7'
                });
                return;
            }

            if (err.response?.status === 403 && err.response?.data?.requires_verification) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Verifikasi Email',
                    text: 'Email belum diverifikasi. Kode OTP baru telah dikirim.',
                    confirmButtonColor: '#398FA7'
                }).then(() => {
                    onNavigate('/verify-otp', {
                        email: err.response.data.email,
                        type: 'email_verification'
                    });
                });
                return;
            }

            Swal.fire({
                icon: 'error',
                title: 'Login Gagal',
                text: err.response?.data?.message || 'Terjadi kesalahan. Coba lagi.',
                confirmButtonColor: '#398FA7'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = () => {
        setLoadingGoogle(true);
        window.location.href = '/auth/google/redirect';
    };

    const handleFillAdmin = () => {
        const latestPass = localStorage.getItem('admin_updated_password') || adminPassword || 'admin123';
        setFormData({
            email: 'admin@mindmetrics.com',
            password: latestPass
        });
    };

    return (
        <div className="auth-page-bg">
            <main className="auth-card-wrapper">
                {/* Hanging Circular Badge */}
                <motion.div
                    initial={{ y: -50, opacity: 0, rotate: -5 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="auth-badge-container"
                >
                    <div className="auth-badge">
                        <img
                            src="/Assets/LOGO.png"
                            alt="Mind Metrics Logo"
                            className="auth-badge-logo"
                        />
                        <span className="auth-badge-title">Mind Metrics</span>
                    </div>
                </motion.div>

                {/* Main Auth Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="auth-card"
                >
                    {/* Left Panel: Illustration & Interactive Characters */}
                    <div className="auth-left-panel">
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            className="auth-know-yourself-badge"
                        >
                            <motion.span
                                animate={{ y: [-2, 2, -2], rotate: [0, 10, -10, 0] }}
                                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                                className="text-lg inline-block"
                            >
                                🧠
                            </motion.span>
                            <span className="auth-know-yourself-text">Know Yourself</span>
                            <svg className="w-4 h-4 text-[#398FA7] ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/>
                            </svg>
                        </motion.div>

                        {/* Live Interactive Characters */}
                        <AuthCharacters />
                    </div>

                    {/* Right Panel: Login Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 25 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                        className="auth-right-panel"
                    >
                        <h1 className="auth-title">
                            SELAMAT DATANG DI MIND<br className="hidden md:inline" /> METRICS
                        </h1>
                        <p className="auth-subtitle">Silahkan masukkan akunmu</p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Field: Email */}
                            <div>
                                <label className="auth-label" htmlFor="login-email">Email</label>
                                <div className="auth-input-wrapper">
                                    <input
                                        type="email"
                                        id="login-email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Masukkan Email..."
                                        className="auth-input"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Field: Kata Sandi */}
                            <div>
                                <label className="auth-label" htmlFor="login-password">Kata Sandi</label>
                                <div className="auth-input-wrapper">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="login-password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Masukkan Kata Sandi..."
                                        className="auth-input pr-10"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="auth-eye-btn"
                                        aria-label="Toggle password visibility"
                                    >
                                        <EyeIcon open={showPassword} />
                                    </button>
                                </div>
                            </div>

                            {/* Link: Lupa Kata Sandi */}
                            <a
                                href="/forgot-password"
                                onClick={(e) => { e.preventDefault(); navigate('/forgot-password'); }}
                                className="auth-forgot-link"
                            >
                                Lupa Kata Sandi
                            </a>

                            {/* Link: Belum Punya Akun */}
                            <p className="auth-register-prompt">
                                Belum Punya Akun?{' '}
                                <a
                                    href="/register"
                                    onClick={(e) => { e.preventDefault(); navigate('/register'); }}
                                    className="auth-register-link"
                                >
                                    Daftar Disini
                                </a>
                            </p>

                            {/* Action Buttons */}
                            <div className="auth-actions">
                                <motion.a
                                    href="/"
                                    onClick={(e) => { e.preventDefault(); navigate('/'); }}
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                    className="auth-btn-back"
                                >
                                    Kembali
                                </motion.a>
                                <motion.button
                                    type="submit"
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                    className={`auth-btn-submit ${lockoutCooldown > 0 ? 'bg-red-500 cursor-not-allowed' : ''}`}
                                    disabled={loading || lockoutCooldown > 0}
                                >
                                    {lockoutCooldown > 0
                                        ? `Terkunci (${lockoutCooldown}s)`
                                        : (loading ? 'Memproses...' : 'Masuk')
                                    }
                                </motion.button>
                            </div>

                            <div className="flex items-center my-3">
                                <div className="flex-1 border-t border-gray-300"></div>
                                <span className="px-3 text-xs text-gray-500 font-medium">Atau masuk dengan</span>
                                <div className="flex-1 border-t border-gray-300"></div>
                            </div>

                            <button
                                type="button"
                                onClick={handleGoogleLogin}
                                disabled={loadingGoogle || loading}
                                className="w-full flex items-center justify-center bg-white border border-gray-300 text-gray-700 font-bold py-2 px-4 rounded-full hover:bg-gray-50 transition duration-300 shadow-xs text-xs md:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loadingGoogle ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Memproses...
                                    </>
                                ) : (
                                    <>
                                        <GoogleIcon />
                                        Google
                                    </>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </motion.div>

                {/* Admin Demo Credentials Quick Fill Banner (Outside Auth Card & Fully Responsive) */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="mt-4 p-3 sm:p-3.5 bg-white/90 backdrop-blur-md border border-[#BDE8F1] rounded-2xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left"
                >
                    <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-2.5 text-xs text-[#0d283e]">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#5BBAD1] to-[#398FA7] text-white flex items-center justify-center text-sm shrink-0 shadow-xs font-bold">
                            🔑
                        </div>
                        <div>
                            <p className="font-bold text-[#0d283e] text-xs sm:text-sm">
                                Informasi Login Admin :
                            </p>
                            <p className="text-[11px] sm:text-xs text-[#1e5868] font-medium mt-0.5">
                                Email: <span className="font-bold text-[#0d283e] bg-[#E8F8FA] px-1.5 py-0.5 rounded border border-[#C5EEF5] select-all">admin@mindmetrics.com</span> | Password: <span className="font-bold text-[#0d283e] bg-[#E8F8FA] px-1.5 py-0.5 rounded border border-[#C5EEF5] select-all">{adminPassword}</span>
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center shrink-0 w-full sm:w-auto justify-center">
                        <motion.button
                            type="button"
                            whileHover={{ scale: 1.05, y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleFillAdmin}
                            className="w-full sm:w-auto px-4 py-2 bg-gradient-to-r from-[#5BBAD1] to-[#398FA7] text-white font-bold text-xs rounded-full shadow-xs hover:shadow-md transition-all cursor-pointer whitespace-nowrap border border-white/30"
                        >
                            Auto-Fill Admin
                        </motion.button>
                    </div>
                </motion.div>
            </main>

            <Footer />
        </div>
    );
}
