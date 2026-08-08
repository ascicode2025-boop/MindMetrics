import React, { useState, useEffect, useRef } from 'react';
import '../../css/Register.css';
import '../../css/VerifyOtp.css';
import Footer from '../Component/Footer';
import { authApi, auth } from '../services/api';
import Swal from 'sweetalert2';

export default function VerifyOtp({ pageData, onNavigate }) {
    const email = pageData?.email || '';
    const type = pageData?.type || 'email_verification';

    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const [resendCooldown, setResendCooldown] = useState(60);
    const inputRefs = useRef([]);

    // Countdown timer
    useEffect(() => {
        if (resendCooldown <= 0) return;
        const timer = setInterval(() => {
            setResendCooldown((prev) => prev - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [resendCooldown]);

    // Auto-focus first input
    useEffect(() => {
        inputRefs.current[0]?.focus();
    }, []);

    const handleChange = (index, value) => {
        if (!/^\d*$/.test(value)) return; // hanya angka

        const newOtp = [...otp];
        newOtp[index] = value.slice(-1); // ambil digit terakhir
        setOtp(newOtp);

        // Auto-focus ke input berikutnya
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasteData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
        if (pasteData.length === 6) {
            setOtp(pasteData.split(''));
            inputRefs.current[5]?.focus();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const code = otp.join('');
        if (code.length !== 6) {
            Swal.fire({
                icon: 'warning',
                title: 'Perhatian',
                text: 'Masukkan 6 digit kode OTP.',
                confirmButtonColor: '#398FA7'
            });
            return;
        }

        setLoading(true);

        try {
            const res = await authApi.verifyOtp({ email, code, type });

            if (type === 'email_verification') {
                // Setelah verifikasi registrasi, default tidak diingat (false)
                // User bisa pilih "Ingat Saya" saat login berikutnya
                auth.saveLogin(res.data.token, res.data.user, false);
                Swal.fire({
                    icon: 'success',
                    title: 'Berhasil',
                    text: 'Email berhasil diverifikasi!',
                    showConfirmButton: false,
                    timer: 1500
                }).then(() => {
                    if (res.data.user.role === 'admin') {
                        onNavigate('/admin/dashboard');
                    } else {
                        onNavigate('/peserta/dashboard');
                    }
                });
            } else {
                // password_reset — simpan reset token dan redirect
                localStorage.setItem('reset_token', res.data.reset_token);
                Swal.fire({
                    icon: 'success',
                    title: 'Berhasil',
                    text: 'Kode OTP valid!',
                    showConfirmButton: false,
                    timer: 1000
                }).then(() => {
                    onNavigate('/reset-password', { email, resetToken: res.data.reset_token });
                });
            }
        } catch (err) {
            Swal.fire({
                icon: 'error',
                title: 'Verifikasi Gagal',
                text: err.response?.data?.message || 'Kode OTP tidak valid.',
                confirmButtonColor: '#398FA7'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        if (resendCooldown > 0) return;

        try {
            await authApi.resendOtp({ email, type });
            setResendCooldown(60);
            setOtp(['', '', '', '', '', '']);
            inputRefs.current[0]?.focus();
            
            Swal.fire({
                icon: 'success',
                title: 'Terkirim',
                text: 'Kode OTP baru telah dikirim ke email Anda!',
                confirmButtonColor: '#398FA7'
            });
        } catch (err) {
            if (err.response?.status === 429) {
                setResendCooldown(err.response.data.remaining || 60);
                Swal.fire({
                    icon: 'warning',
                    title: 'Tunggu Sebentar',
                    text: `Tunggu ${err.response.data.remaining || 60} detik sebelum meminta kode baru.`,
                    confirmButtonColor: '#398FA7'
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Gagal',
                    text: err.response?.data?.message || 'Gagal mengirim ulang OTP. Silakan coba lagi.',
                    confirmButtonColor: '#398FA7'
                });
            }
        }
    };

    const navigate = (path) => {
        window.history.pushState({}, '', path);
        window.dispatchEvent(new PopStateEvent('popstate'));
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
                        <h1 className="auth-title">VERIFIKASI KODE OTP</h1>
                        <p className="auth-subtitle">
                            {type === 'email_verification'
                                ? 'Masukkan kode 6 digit yang dikirim ke email kamu untuk verifikasi.'
                                : 'Masukkan kode 6 digit yang dikirim ke email kamu untuk reset password.'}
                        </p>

                        <p className="otp-email-display">{email}</p>

                        <form onSubmit={handleSubmit}>
                            {/* OTP Input Boxes */}
                            <div className="otp-input-group">
                                {otp.map((digit, index) => (
                                    <input
                                        key={index}
                                        ref={(el) => (inputRefs.current[index] = el)}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e) => handleChange(index, e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(index, e)}
                                        onPaste={index === 0 ? handlePaste : undefined}
                                        className="otp-input-box"
                                        autoComplete="off"
                                    />
                                ))}
                            </div>

                            {/* Resend */}
                            <div className="otp-resend-container">
                                <span className="otp-resend-text">Tidak menerima kode? </span>
                                {resendCooldown > 0 ? (
                                    <span className="otp-resend-timer">Kirim ulang ({resendCooldown}s)</span>
                                ) : (
                                    <button type="button" onClick={handleResend} className="otp-resend-btn">
                                        Kirim Ulang
                                    </button>
                                )}
                            </div>

                            {/* Buttons */}
                            <div className="auth-actions">
                                <a
                                    href="/login"
                                    onClick={(e) => { e.preventDefault(); navigate('/login'); }}
                                    className="auth-btn-back"
                                >
                                    Kembali
                                </a>
                                <button type="submit" className="auth-btn-submit" disabled={loading}>
                                    {loading ? 'Memverifikasi...' : 'Verifikasi'}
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
