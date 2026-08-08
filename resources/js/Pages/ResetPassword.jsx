import React, { useState } from 'react';
import '../../css/Login.css';
import Footer from '../Component/Footer';
import { auth } from '../services/api';
import api from '../services/api';
import Swal from 'sweetalert2';

function EyeIcon({ open }) {
    if (open) {
        return (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
        );
    }
    return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.05 10.05 0 014.122-.963c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21M3 3l18 18" />
        </svg>
    );
}

export default function ResetPassword({ pageData, onNavigate }) {
    const resetToken = pageData?.resetToken || localStorage.getItem('reset_token') || '';

    const [formData, setFormData] = useState({
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = (path) => {
        window.history.pushState({}, '', path);
        window.dispatchEvent(new PopStateEvent('popstate'));
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Gunakan reset token sebagai Bearer token
            await api.post('/reset-password', formData, {
                headers: {
                    Authorization: `Bearer ${resetToken}`,
                },
            });

            localStorage.removeItem('reset_token');
            auth.logout();

            Swal.fire({
                icon: 'success',
                title: 'Berhasil!',
                text: 'Password berhasil direset! Mengarahkan ke halaman login...',
                showConfirmButton: false,
                timer: 2000
            }).then(() => {
                navigate('/login');
            });
            
        } catch (err) {
            if (err.response?.status === 422) {
                const errors = err.response.data.errors;
                const firstError = Object.values(errors || {})[0];
                
                Swal.fire({
                    icon: 'error',
                    title: 'Validasi Gagal',
                    text: firstError ? firstError[0] : 'Validasi gagal.',
                    confirmButtonColor: '#398FA7'
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: err.response?.data?.message || 'Terjadi kesalahan. Coba lagi.',
                    confirmButtonColor: '#398FA7'
                });
            }
        } finally {
            setLoading(false);
        }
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
                <div className="auth-card">
                    {/* Left Panel */}
                    <div className="auth-left-panel">
                        <div className="auth-know-yourself">
                            <span className="text-xl">🧠</span>
                            <span className="auth-know-yourself-text">Know Yourself</span>
                        </div>
                        <div className="auth-characters">
                            <img src="/Assets/Prempuan.png" alt="Perempuan" className="auth-character-img" />
                            <img src="/Assets/Laki-laki.png" alt="Laki-laki" className="auth-character-img" />
                        </div>
                    </div>

                    {/* Right Panel */}
                    <div className="auth-right-panel">
                        <h1 className="auth-title">RESET KATA SANDI</h1>
                        <p className="auth-subtitle">Masukkan kata sandi baru kamu.</p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Password Baru */}
                                <div>
                                    <label className="auth-label" htmlFor="reset-password">Kata Sandi Baru</label>
                                    <div className="auth-input-wrapper">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            id="reset-password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Masukkan Kata Sandi Baru..."
                                            className="auth-input pr-10"
                                            required
                                            minLength={8}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="auth-eye-btn"
                                        >
                                            <EyeIcon open={showPassword} />
                                        </button>
                                    </div>
                                </div>

                                {/* Konfirmasi Password */}
                                <div>
                                    <label className="auth-label" htmlFor="reset-confirm">Konfirmasi Kata Sandi</label>
                                    <div className="auth-input-wrapper">
                                        <input
                                            type={showConfirm ? "text" : "password"}
                                            id="reset-confirm"
                                            name="password_confirmation"
                                            value={formData.password_confirmation}
                                            onChange={handleChange}
                                            placeholder="Konfirmasi Kata Sandi..."
                                            className="auth-input pr-10"
                                            required
                                            minLength={8}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirm(!showConfirm)}
                                            className="auth-eye-btn"
                                        >
                                            <EyeIcon open={showConfirm} />
                                        </button>
                                    </div>
                                </div>

                                {/* Buttons */}
                                <div className="auth-actions" style={{ marginTop: '2rem' }}>
                                    <a
                                        href="/login"
                                        onClick={(e) => { e.preventDefault(); navigate('/login'); }}
                                        className="auth-btn-back"
                                    >
                                        Kembali
                                    </a>
                                    <button type="submit" className="auth-btn-submit" disabled={loading}>
                                        {loading ? 'Menyimpan...' : 'Simpan Password'}
                                    </button>
                                </div>
                            </form>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
