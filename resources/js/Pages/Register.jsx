import React, { useState, useEffect, useRef } from 'react';
import '../../css/Register.css';
import Footer from '../Component/Footer';
import { authApi } from '../services/api';
import Swal from 'sweetalert2';
import ReCAPTCHA from "react-google-recaptcha";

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

export default function Register({ onNavigate }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: ''
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    
    const recaptchaRef = useRef();

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const error = urlParams.get('error');

        if (error === 'not_registered') {
            Swal.fire({
                icon: 'warning',
                title: 'Akun Belum Terdaftar',
                text: 'Akun Google Anda belum terdaftar di sistem kami. Silakan daftar terlebih dahulu.',
                confirmButtonColor: '#398FA7'
            });
            
            // Hapus parameter dari URL agar popup tidak muncul terus-menerus jika direfresh
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear field error on change
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});

        const recaptchaToken = recaptchaRef.current?.getValue();
        if (!recaptchaToken) {
            setErrors({ 'g-recaptcha-response': ['Harap selesaikan reCAPTCHA terlebih dahulu.'] });
            setLoading(false);
            return;
        }

        const payload = { ...formData, 'g-recaptcha-response': recaptchaToken };

        try {
            const res = await authApi.register(payload);
            
            Swal.fire({
                icon: 'success',
                title: 'Berhasil!',
                text: 'Registrasi berhasil! Silahkan cek email untuk kode OTP.',
                confirmButtonColor: '#398FA7'
            }).then(() => {
                onNavigate('/verify-otp', { email: formData.email, type: 'email_verification' });
            });
            
        } catch (err) {
            if (recaptchaRef.current) {
                recaptchaRef.current.reset();
            }

            if (err.response?.status === 422) {
                const validationErrors = err.response.data.errors || {};
                setErrors(validationErrors);
                
                let errorHtml = '<ul style="text-align: left;">';
                for (const key in validationErrors) {
                    errorHtml += `<li>${validationErrors[key][0]}</li>`;
                }
                errorHtml += '</ul>';

                Swal.fire({
                    icon: 'error',
                    title: 'Validasi Gagal',
                    html: errorHtml,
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

    const navigate = (path) => {
        window.history.pushState({}, '', path);
        window.dispatchEvent(new PopStateEvent('popstate'));
    };

    return (
        <div className="auth-page-bg">
            <main className="auth-card-wrapper">
                {/* Hanging Circular Badge */}
                <div className="auth-badge-container">
                    <div className="auth-badge">
                        <img
                            src="/Assets/LOGO.png"
                            alt="Mind Metrics Logo"
                            className="auth-badge-logo"
                        />
                        <span className="auth-badge-title">Mind Metrics</span>
                    </div>
                </div>

                {/* Main Auth Card */}
                <div className="auth-card">
                    {/* Left Panel: Illustration */}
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

                    {/* Right Panel: Register Form */}
                    <div className="auth-right-panel">
                        <h1 className="auth-title">HAI, DAFTARKAN DIRIMU DISINI</h1>
                        <p className="auth-subtitle">Silahkan simpan datamu</p>

                        <form onSubmit={handleSubmit} className="space-y-3.5">
                            {/* Field: Nama */}
                            <div>
                                <label className="auth-label" htmlFor="nama">Nama</label>
                                <div className="auth-input-wrapper">
                                    <input
                                        type="text"
                                        id="nama"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Masukkan Nama..."
                                        className={`auth-input ${errors.name ? 'auth-input-error' : ''}`}
                                        required
                                    />
                                </div>
                                {errors.name && <p className="auth-field-error">{errors.name[0]}</p>}
                            </div>

                            {/* Field: Email */}
                            <div>
                                <label className="auth-label" htmlFor="email">Email</label>
                                <div className="auth-input-wrapper">
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Masukkan Email..."
                                        className={`auth-input ${errors.email ? 'auth-input-error' : ''}`}
                                        required
                                    />
                                </div>
                                {errors.email && <p className="auth-field-error">{errors.email[0]}</p>}
                            </div>

                            {/* Field: Kata Sandi */}
                            <div>
                                <label className="auth-label" htmlFor="password">Kata Sandi</label>
                                <div className="auth-input-wrapper">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Masukkan Kata Sandi..."
                                        className={`auth-input pr-10 ${errors.password ? 'auth-input-error' : ''}`}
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
                                {errors.password && <p className="auth-field-error">{errors.password[0]}</p>}
                            </div>

                            {/* Field: Konfirmasi Kata Sandi */}
                            <div>
                                <label className="auth-label" htmlFor="password_confirmation">Konfirmasi Kata Sandi</label>
                                <div className="auth-input-wrapper">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        id="password_confirmation"
                                        name="password_confirmation"
                                        value={formData.password_confirmation}
                                        onChange={handleChange}
                                        placeholder="Masukkan Kata Sandi..."
                                        className="auth-input pr-10"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="auth-eye-btn"
                                        aria-label="Toggle confirm password visibility"
                                    >
                                        <EyeIcon open={showConfirmPassword} />
                                    </button>
                                </div>
                            </div>

                            {/* Field: reCAPTCHA */}
                            <div className="flex flex-col items-center justify-center my-4">
                                <ReCAPTCHA
                                    ref={recaptchaRef}
                                    sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY || '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI'}
                                />
                                {errors['g-recaptcha-response'] && <p className="auth-field-error mt-2">{errors['g-recaptcha-response'][0]}</p>}
                            </div>

                            {/* Action Buttons */}
                            <div className="auth-actions">
                                <a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }} className="auth-btn-back">
                                    Kembali
                                </a>
                                <button type="submit" className="auth-btn-submit" disabled={loading}>
                                    {loading ? 'Mendaftar...' : 'Daftar'}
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
