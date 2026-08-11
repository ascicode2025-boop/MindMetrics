import React, { useState } from 'react';
import Navbar from '../../Component/Peserta/Navbar';
import Footer from '../../Component/Footer';
import { auth } from '../../services/api';
import Swal from 'sweetalert2';
import '../../../css/Peserta/Profil.css';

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

function StarShape() {
    return (
        <svg viewBox="0 0 24 24" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#398FA7" />
        </svg>
    );
}

export default function ProfilPeserta({ onNavigate }) {
    const user = auth.getUser() || { name: 'Peserta', email: 'peserta@email.com', role: 'peserta' };

    // Form Profile
    const [name, setName] = useState(user.name || '');
    const [email, setEmail] = useState(user.email || '');
    const [savingProfile, setSavingProfile] = useState(false);

    // Form Password
    const [passwords, setPasswords] = useState({
        current: '',
        new: '',
        confirm: ''
    });
    const [showPass, setShowPass] = useState({
        current: false,
        new: false,
        confirm: false
    });
    const [savingPassword, setSavingPassword] = useState(false);

    const handleProfileSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) {
            Swal.fire({
                icon: 'warning',
                title: 'Perhatian',
                text: 'Nama tidak boleh kosong.',
                confirmButtonColor: '#398FA7'
            });
            return;
        }

        setSavingProfile(true);
        setTimeout(() => {
            // Update auth state locally
            const updatedUser = { ...user, name: name.trim() };
            const token = auth.getToken();
            if (token) {
                auth.saveLogin(token, updatedUser);
            }

            setSavingProfile(false);
            Swal.fire({
                icon: 'success',
                title: 'Berhasil!',
                text: 'Informasi profil berhasil diperbarui.',
                confirmButtonColor: '#398FA7',
                timer: 1800,
                showConfirmButton: false
            });
        }, 500);
    };

    const handlePasswordSubmit = (e) => {
        e.preventDefault();
        if (!passwords.current || !passwords.new || !passwords.confirm) {
            Swal.fire({
                icon: 'warning',
                title: 'Perhatian',
                text: 'Harap isi seluruh bidang kata sandi.',
                confirmButtonColor: '#398FA7'
            });
            return;
        }

        if (passwords.new.length < 8) {
            Swal.fire({
                icon: 'warning',
                title: 'Perhatian',
                text: 'Kata sandi baru minimal 8 karakter.',
                confirmButtonColor: '#398FA7'
            });
            return;
        }

        if (passwords.new !== passwords.confirm) {
            Swal.fire({
                icon: 'error',
                title: 'Password Tidak Cocok',
                text: 'Konfirmasi kata sandi baru tidak sesuai.',
                confirmButtonColor: '#398FA7'
            });
            return;
        }

        setSavingPassword(true);
        setTimeout(() => {
            setSavingPassword(false);
            setPasswords({ current: '', new: '', confirm: '' });
            Swal.fire({
                icon: 'success',
                title: 'Berhasil!',
                text: 'Kata sandi berhasil diperbarui.',
                confirmButtonColor: '#398FA7',
                timer: 1800,
                showConfirmButton: false
            });
        }, 600);
    };

    // Get user initial for avatar circle
    const initialLetter = name ? name.charAt(0).toUpperCase() : 'P';

    return (
        <div className="profil-page">
            {/* Navbar */}
            <Navbar activeTab="profil" onNavigate={onNavigate} />

            {/* Decorative Stars */}
            <div className="profil-star profil-star-1"><StarShape /></div>
            <div className="profil-star profil-star-2"><StarShape /></div>
            <div className="profil-star profil-star-3"><StarShape /></div>

            {/* Main Container */}
            <main className="profil-main-container">
                {/* Header Title */}
                <div className="profil-header-wrap">
                    <div className="profil-title-row">
                        <div className="profil-title-dash" />
                        <h1 className="profil-title">Profil Saya</h1>
                    </div>
                    <p className="profil-subtitle">
                        Kelola informasi akun dan kata sandi kamu di sini.
                    </p>
                </div>

                {/* Hero Profile Overview Card */}
                <div className="profil-hero-card">
                    <div className="profil-user-left">
                        <div className="profil-avatar-ring">
                            <div className="profil-avatar-inner">
                                {initialLetter}
                            </div>
                        </div>
                        <div className="profil-user-info">
                            <h2 className="profil-user-name">{name || 'Peserta'}</h2>
                            <p className="profil-user-email">{email}</p>
                            <div className="profil-badges-row">
                                <span className="badge-role">Peserta Asesmen</span>
                                <span className="badge-status-active">Akun Aktif</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats Bar */}
                    <div className="profil-stats-bar">
                        <div className="profil-stat-item">
                            <span className="profil-stat-val">1</span>
                            <span className="profil-stat-lbl">Tes Diikuti</span>
                        </div>
                        <div className="profil-stat-divider" />
                        <div className="profil-stat-item">
                            <span className="profil-stat-val">DISC</span>
                            <span className="profil-stat-lbl">Tipe Asesmen</span>
                        </div>
                        <div className="profil-stat-divider" />
                        <div className="profil-stat-item">
                            <span className="profil-stat-val" style={{ color: '#166534' }}>Aktif</span>
                            <span className="profil-stat-lbl">Status Email</span>
                        </div>
                    </div>
                </div>

                {/* Content Grid (2 Forms Side-by-Side) */}
                <div className="profil-content-grid">
                    {/* Card 1: Informasi Pribadi */}
                    <div className="profil-card">
                        <div className="profil-card-title-wrap">
                            <div className="profil-card-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </div>
                            <h3 className="profil-card-title">Informasi Pribadi</h3>
                        </div>

                        <form onSubmit={handleProfileSubmit} className="flex flex-col gap-4">
                            <div className="profil-form-group">
                                <label className="profil-label" htmlFor="user-name">Nama Lengkap</label>
                                <div className="profil-input-wrapper">
                                    <input
                                        type="text"
                                        id="user-name"
                                        className="profil-input"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Masukkan nama lengkap..."
                                        required
                                    />
                                </div>
                            </div>

                            <div className="profil-form-group">
                                <label className="profil-label" htmlFor="user-email">Email</label>
                                <div className="profil-input-wrapper">
                                    <input
                                        type="email"
                                        id="user-email"
                                        className="profil-input"
                                        value={email}
                                        disabled
                                    />
                                </div>
                                <span className="text-[11px] text-slate-500 font-medium ml-1 mt-1">
                                    Email terdaftar tidak dapat diubah secara langsung.
                                </span>
                            </div>

                            <div className="pt-2">
                                <button type="submit" className="profil-btn-save" disabled={savingProfile}>
                                    {savingProfile ? 'Menyimpan...' : 'Simpan Profil'}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Card 2: Ubah Kata Sandi */}
                    <div className="profil-card">
                        <div className="profil-card-title-wrap">
                            <div className="profil-card-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                            </div>
                            <h3 className="profil-card-title">Ubah Kata Sandi</h3>
                        </div>

                        <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-4">
                            <div className="profil-form-group">
                                <label className="profil-label" htmlFor="pass-current">Kata Sandi Saat Ini</label>
                                <div className="profil-input-wrapper">
                                    <input
                                        type={showPass.current ? 'text' : 'password'}
                                        id="pass-current"
                                        className="profil-input pr-10"
                                        value={passwords.current}
                                        onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                                        placeholder="Masukkan kata sandi lama..."
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="profil-eye-btn"
                                        onClick={() => setShowPass({ ...showPass, current: !showPass.current })}
                                    >
                                        <EyeIcon open={showPass.current} />
                                    </button>
                                </div>
                            </div>

                            <div className="profil-form-group">
                                <label className="profil-label" htmlFor="pass-new">Kata Sandi Baru</label>
                                <div className="profil-input-wrapper">
                                    <input
                                        type={showPass.new ? 'text' : 'password'}
                                        id="pass-new"
                                        className="profil-input pr-10"
                                        value={passwords.new}
                                        onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                                        placeholder="Masukkan kata sandi baru (min 8 karakter)..."
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="profil-eye-btn"
                                        onClick={() => setShowPass({ ...showPass, new: !showPass.new })}
                                    >
                                        <EyeIcon open={showPass.new} />
                                    </button>
                                </div>
                            </div>

                            <div className="profil-form-group">
                                <label className="profil-label" htmlFor="pass-confirm">Konfirmasi Kata Sandi Baru</label>
                                <div className="profil-input-wrapper">
                                    <input
                                        type={showPass.confirm ? 'text' : 'password'}
                                        id="pass-confirm"
                                        className="profil-input pr-10"
                                        value={passwords.confirm}
                                        onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                                        placeholder="Ulangi kata sandi baru..."
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="profil-eye-btn"
                                        onClick={() => setShowPass({ ...showPass, confirm: !showPass.confirm })}
                                    >
                                        <EyeIcon open={showPass.confirm} />
                                    </button>
                                </div>
                            </div>

                            <div className="pt-2">
                                <button type="submit" className="profil-btn-save" disabled={savingPassword}>
                                    {savingPassword ? 'Memproses...' : 'Ubah Password'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
}
