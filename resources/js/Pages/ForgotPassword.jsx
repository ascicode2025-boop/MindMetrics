import React, { useState } from 'react';
import '../../css/Login.css';
import Footer from '../Component/Footer';
import { authApi } from '../services/api';
import Swal from 'sweetalert2';

export default function ForgotPassword({ onNavigate }) {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const navigate = (path) => {
        window.history.pushState({}, '', path);
        window.dispatchEvent(new PopStateEvent('popstate'));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await authApi.forgotPassword({ email });
            setSent(true);
            
            Swal.fire({
                icon: 'success',
                title: 'Berhasil!',
                text: 'Kode OTP telah dikirim ke email kamu!',
                showConfirmButton: false,
                timer: 1500
            }).then(() => {
                onNavigate('/verify-otp', { email, type: 'password_reset' });
            });
            
        } catch (err) {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: err.response?.data?.message || 'Terjadi kesalahan. Coba lagi.',
                confirmButtonColor: '#398FA7'
            });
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
                        <h1 className="auth-title">LUPA KATA SANDI</h1>
                        <p className="auth-subtitle">
                            Masukkan email yang terdaftar. Kami akan mengirim kode OTP untuk mereset kata sandi.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="auth-label" htmlFor="forgot-email">Email</label>
                                <div className="auth-input-wrapper">
                                    <input
                                        type="email"
                                        id="forgot-email"
                                        value={email}
                                        onChange={(e) => { setEmail(e.target.value); }}
                                        placeholder="Masukkan Email..."
                                        className="auth-input"
                                        required
                                    />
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
                                <button type="submit" className="auth-btn-submit" disabled={loading || sent}>
                                    {loading ? 'Mengirim...' : sent ? 'Terkirim!' : 'Kirim OTP'}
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
