import React, { useState } from 'react';
import '../../css/Register.css';
import Footer from '../Component/Footer';

// Eye Icon Component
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

export default function Register() {
    const [formData, setFormData] = useState({
        nama: '',
        email: '',
        password: '',
        password_confirmation: ''
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Register Submitted:', formData);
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
                        {/* Top Accent: Know Yourself */}
                        <div className="auth-know-yourself">
                            <span className="text-xl">🧠</span>
                            <span className="auth-know-yourself-text">Know Yourself</span>
                        </div>

                        {/* Character Images */}
                        <div className="auth-characters">
                            <img 
                                src="/Assets/Prempuan.png" 
                                alt="Perempuan" 
                                className="auth-character-img"
                            />
                            <img 
                                src="/Assets/Laki-laki.png" 
                                alt="Laki-laki" 
                                className="auth-character-img"
                            />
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
                                        name="nama"
                                        value={formData.nama}
                                        onChange={handleChange}
                                        placeholder="Masukkan Nama..." 
                                        className="auth-input"
                                        required
                                    />
                                </div>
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
                                        className="auth-input"
                                        required
                                    />
                                </div>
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

                            {/* Action Buttons */}
                            <div className="auth-actions">
                                <a href="/" className="auth-btn-back">
                                    Kembali
                                </a>
                                <button type="submit" className="auth-btn-submit">
                                    Daftar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>

            {/* Global Footer */}
            <Footer />
        </div>
    );
}
