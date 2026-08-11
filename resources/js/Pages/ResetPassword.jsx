import React, { useState } from 'react';
import '../../css/Login.css';
import Footer from '../Component/Footer';
import { auth } from '../services/api';
import api from '../services/api';
import Swal from 'sweetalert2';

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
