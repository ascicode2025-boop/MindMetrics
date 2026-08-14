import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../../Component/Peserta/Navbar';
import Footer from '../../Component/Footer';
import AvatarStudioModal from '../../Component/Peserta/AvatarStudioModal';
import { auth, authApi, discApi } from '../../services/api';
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
    const fileInputRef = useRef(null);

    const [searchQuery, setSearchQuery] = useState('');
    // Form Profile State
    const [name, setName] = useState(user.name || '');
    const [email, setEmail] = useState(user.email || '');
    const [avatar, setAvatar] = useState(user.avatar || null);
    const [savingProfile, setSavingProfile] = useState(false);
    const [isStudioOpen, setIsStudioOpen] = useState(false);

    // Form Password State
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
    const [testHistory, setTestHistory] = useState([]);

    useEffect(() => {
        discApi.getHistory()
            .then(res => {
                if (res.data?.history) {
                    setTestHistory(res.data.history);
                }
            })
            .catch(() => {});
    }, []);

    // Avatar Upload Handler
    const handleAvatarChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validasi tipe berkas
        if (!file.type.startsWith('image/')) {
            Swal.fire({
                icon: 'error',
                title: 'Format Berkas Salah!',
                text: 'Harap unggah berkas gambar dengan format JPG, PNG, atau GIF.',
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' }
            });
            return;
        }

        // Validasi ukuran (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            Swal.fire({
                icon: 'warning',
                title: 'Ukuran Terlalu Besar!',
                text: 'Ukuran foto profil maksimal adalah 5MB.',
                confirmButtonColor: '#398FA7',
                confirmButtonText: 'Pilih Foto Lain',
                customClass: { popup: 'rounded-3xl' }
            });
            if (e.target) e.target.value = '';
            return;
        }

        // Read and save avatar to database
        const reader = new FileReader();
        reader.onloadend = async () => {
            const base64Image = reader.result;
            setAvatar(base64Image);
            auth.updateUser({ avatar: base64Image, original_avatar: base64Image });

            try {
                await authApi.updateProfile({ avatar: base64Image, original_avatar: base64Image });
            } catch (err) {
                console.error("Update avatar DB notice:", err);
            }

            // Success Popup
            Swal.fire({
                icon: 'success',
                title: 'Foto Profil Diperbarui!',
                text: 'Foto profil barumu berhasil diunggah dan tersimpan.',
                timer: 1800,
                showConfirmButton: false,
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' }
            });
        };
        reader.readAsDataURL(file);
    };

    // Save Avatar & Frame from Studio Modal
    const handleSaveAvatarFromStudio = ({ dataUrl, originalDataUrl }) => {
        const masterOrig = originalDataUrl || dataUrl;
        setAvatar(dataUrl);
        auth.updateUser({ avatar: dataUrl, original_avatar: masterOrig });

        Swal.fire({
            icon: 'success',
            title: 'Foto Profil Diperbarui!',
            text: 'Foto profil barumu berhasil disimpan.',
            timer: 1800,
            showConfirmButton: false,
            confirmButtonColor: '#398FA7',
            customClass: { popup: 'rounded-3xl' }
        });

        // Async sync to DB in background
        authApi.updateProfile({ avatar: dataUrl, original_avatar: masterOrig }).catch((err) => {
            console.error("Update avatar studio notice:", err);
        });
    };

    // Remove Profile Photo Handler (Persisted to DB)
    const handleRemoveAvatar = () => {
        if (!avatar) return;

        Swal.fire({
            icon: 'question',
            title: 'Hapus Foto Profil?',
            text: 'Apakah kamu yakin ingin menghapus foto profil dan kembali menggunakan inisial nama?',
            showCancelButton: true,
            confirmButtonText: 'Ya, Hapus',
            cancelButtonText: 'Batal',
            confirmButtonColor: '#e11d48',
            cancelButtonColor: '#94a3b8',
            customClass: { popup: 'rounded-3xl' }
        }).then(async (result) => {
            if (result.isConfirmed) {
                setAvatar(null);
                auth.updateUser({ avatar: null });
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }

                try {
                    await authApi.updateProfile({ avatar: null });
                } catch (err) {
                    console.error("Remove avatar DB notice:", err);
                }

                Swal.fire({
                    icon: 'success',
                    title: 'Berhasil Dihapus!',
                    text: 'Foto profil telah dikembalikan ke inisial standar.',
                    timer: 1600,
                    showConfirmButton: false,
                    customClass: { popup: 'rounded-3xl' }
                });
            }
        });
    };

    // Update Profile Name Handler (Persisted to DB)
    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        if (!name.trim()) {
            Swal.fire({
                icon: 'warning',
                title: 'Peringatan!',
                text: 'Nama lengkap tidak boleh kosong.',
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' }
            });
            return;
        }

        setSavingProfile(true);
        try {
            await authApi.updateProfile({ name: name.trim() });
            auth.updateUser({ name: name.trim() });

            Swal.fire({
                icon: 'success',
                title: 'Berhasil!',
                text: 'Informasi profil berhasil diperbarui.',
                confirmButtonColor: '#398FA7',
                timer: 1800,
                showConfirmButton: false,
                customClass: { popup: 'rounded-3xl' }
            });
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Gagal Menyimpan!',
                text: error.response?.data?.message || 'Gagal memperbarui profil.',
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' }
            });
        } finally {
            setSavingProfile(false);
        }
    };

    // Change Password Handler (Persisted to DB)
    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        if (!passwords.current || !passwords.new || !passwords.confirm) {
            Swal.fire({
                icon: 'warning',
                title: 'Peringatan',
                text: 'Harap isi seluruh bidang kata sandi.',
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' }
            });
            return;
        }

        if (passwords.new.length < 8) {
            Swal.fire({
                icon: 'warning',
                title: 'Kata Sandi Kurang Panjang!',
                text: 'Kata sandi baru harus memiliki minimal 8 karakter.',
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' }
            });
            return;
        }

        if (passwords.new !== passwords.confirm) {
            Swal.fire({
                icon: 'error',
                title: 'Konfirmasi Tidak Cocok!',
                text: 'Konfirmasi kata sandi baru tidak sesuai dengan kata sandi baru.',
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' }
            });
            return;
        }

        setSavingPassword(true);
        try {
            await authApi.changePassword({
                current_password: passwords.current,
                password: passwords.new,
                password_confirmation: passwords.confirm
            });

            setPasswords({ current: '', new: '', confirm: '' });
            Swal.fire({
                icon: 'success',
                title: 'Berhasil!',
                text: 'Kata sandi akunmu berhasil diperbarui.',
                confirmButtonColor: '#398FA7',
                timer: 1800,
                showConfirmButton: false,
                customClass: { popup: 'rounded-3xl' }
            });
        } catch (error) {
            let errorMsg = error.response?.data?.message;
            if (error.response?.data?.errors) {
                const errObj = error.response.data.errors;
                const firstKey = Object.keys(errObj)[0];
                if (firstKey && errObj[firstKey]?.[0]) {
                    errorMsg = errObj[firstKey][0];
                }
            }

            if (errorMsg?.includes('at least one number') || errorMsg?.includes('must contain at least one number')) {
                errorMsg = 'Kata sandi baru harus mengandung minimal satu angka.';
            } else if (errorMsg?.includes('at least one letter') || errorMsg?.includes('must contain at least one letter')) {
                errorMsg = 'Kata sandi baru harus mengandung minimal satu huruf.';
            }

            Swal.fire({
                icon: 'error',
                title: 'Gagal Mengubah Kata Sandi!',
                text: errorMsg || 'Kata sandi saat ini salah atau konfirmasi tidak cocok.',
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' }
            });
        } finally {
            setSavingPassword(false);
        }
    };

    // Get user initial for avatar circle
    const initialLetter = name ? name.charAt(0).toUpperCase() : 'P';

    return (
        <div className="profil-page">
            {/* Navbar */}
            <Navbar activeTab="profil" onNavigate={onNavigate} onSearch={(q) => setSearchQuery(q)} />

            {/* Decorative Stars with Smooth Continuous Motion */}
            <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
                className="profil-star profil-star-1"
            >
                <StarShape />
            </motion.div>
            <motion.div 
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                className="profil-star profil-star-2"
            >
                <StarShape />
            </motion.div>
            <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
                className="profil-star profil-star-3"
            >
                <StarShape />
            </motion.div>

            {/* Main Container */}
            <motion.main 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="profil-main-container"
            >
                {/* Header Title */}
                <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="profil-header-wrap"
                >
                    <div className="profil-title-row">
                        <div className="profil-title-dash" />
                        <h1 className="profil-title">Profil Saya</h1>
                    </div>
                    <p className="profil-subtitle">
                        Kelola informasi akun dan kata sandi kamu di sini.
                    </p>
                </motion.div>

                {/* 🔍 Search Active Notification Banner */}
                {searchQuery.trim() && (
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-[#257393]/30 shadow-md flex items-center justify-between gap-3"
                    >
                        <div className="flex items-center gap-2.5">
                            <span className="text-lg">🔍</span>
                            <div>
                                <p className="text-[10px] font-extrabold text-[#257393] uppercase tracking-wider">Pencarian Profil Aktif</p>
                                <p className="text-xs font-bold text-slate-800">Menampilkan hasil untuk: <span className="text-[#257393]">"{searchQuery}"</span></p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            className="px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-all cursor-pointer"
                        >
                            ✕ Clear
                        </button>
                    </motion.div>
                )}

                {/* Hidden File Input for Avatar Upload */}
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    accept="image/png, image/jpeg, image/jpg, image/webp, image/gif" 
                    onChange={handleAvatarChange} 
                    style={{ display: 'none' }} 
                />

                {/* Hero Profile Overview Card */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200 }}
                    className="profil-hero-card"
                >
                    <div className="profil-user-left">
                        {/* Interactive Avatar Ring with Camera Button */}
                        <div className={`profil-avatar-ring ${avatar ? 'has-photo' : 'no-photo'}`}>
                            {avatar ? (
                                <img 
                                    src={avatar} 
                                    alt={name || 'Foto Profil'} 
                                    className="profil-avatar-img" 
                                />
                            ) : (
                                <div className="profil-avatar-inner">
                                    {initialLetter}
                                </div>
                            )}

                            {/* Camera Icon Overlay Badge */}
                            <motion.button
                                type="button"
                                whileHover={{ scale: 1.15, rotate: 10 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => fileInputRef.current?.click()}
                                className="profil-avatar-upload-btn cursor-pointer"
                                title="Unggah / Ubah Foto Profil"
                            >
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </motion.button>
                        </div>

                        <div className="profil-user-info">
                            <div className="flex items-center gap-2">
                                <h2 className="profil-user-name">{name || 'Peserta'}</h2>
                            </div>
                            <p className="profil-user-email">{email}</p>

                            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                                <motion.button
                                    type="button"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setIsStudioOpen(true)}
                                    className="text-[11px] font-extrabold text-[#398FA7] bg-gradient-to-r from-[#E8F8FA] to-[#d0f1f7] hover:from-[#d0f1f7] hover:to-[#bde8f1] px-3 py-1 rounded-full border border-[#398FA7]/30 shadow-2xs transition-all cursor-pointer flex items-center gap-1.5"
                                >
                                    ✨ Studio Avatar & Foto
                                </motion.button>
                                <motion.button
                                    type="button"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => fileInputRef.current?.click()}
                                    className="text-[11px] font-bold text-[#398FA7] bg-[#E8F8FA] hover:bg-[#d0f1f7] px-2.5 py-1 rounded-full border border-[#BDE8F1] transition-all cursor-pointer flex items-center gap-1"
                                >
                                    📷 Upload Foto
                                </motion.button>
                                {avatar && (
                                    <motion.button
                                        type="button"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={handleRemoveAvatar}
                                        className="text-[11px] font-bold text-red-500 bg-red-50 hover:bg-red-100 px-2.5 py-1 rounded-full border border-red-200 transition-all cursor-pointer"
                                    >
                                        🗑️ Hapus Foto
                                    </motion.button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats Bar */}
                    <div className="profil-stats-bar">
                        <div className="profil-stat-item">
                            <span className="profil-stat-val">{testHistory.length}</span>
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
                            <span className="profil-stat-lbl">Status Akun</span>
                        </div>
                    </div>
                </motion.div>

                {/* Content Grid (2 Forms Side-by-Side) */}
                <div className="profil-content-grid">
                    {/* Card 1: Informasi Pribadi */}
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.45, delay: 0.3 }}
                        className="profil-card"
                    >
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
                                <div className="flex items-center justify-between mb-1">
                                    <label className="profil-label m-0" htmlFor="user-email">Alamat Email</label>
                                    <span className="text-[10px] font-extrabold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200/80 flex items-center gap-1">
                                        🔒 Tidak Dapat Diubah
                                    </span>
                                </div>
                                <div className="profil-input-wrapper disabled">
                                    <input
                                        type="email"
                                        id="user-email"
                                        className="profil-input disabled"
                                        value={email}
                                        disabled
                                    />
                                </div>
                                <p className="profil-help-text">Email digunakan untuk otentikasi akun dan tidak dapat diganti secara mandiri.</p>
                            </div>

                            <div className="pt-2">
                                <motion.button 
                                    type="submit" 
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="profil-btn-save cursor-pointer" 
                                    disabled={savingProfile}
                                >
                                    {savingProfile ? 'Memproses...' : 'Simpan Perubahan Profil'}
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>

                    {/* Card 2: Keamanan & Kata Sandi */}
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.45, delay: 0.35 }}
                        className="profil-card"
                    >
                        <div className="profil-card-title-wrap">
                            <div className="profil-card-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                            </div>
                            <h3 className="profil-card-title">Keamanan Kata Sandi</h3>
                        </div>

                        <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-4">
                            <div className="profil-form-group">
                                <label className="profil-label" htmlFor="curr-pass">Kata Sandi Saat Ini</label>
                                <div className="profil-input-wrapper">
                                    <input
                                        type={showPass.current ? "text" : "password"}
                                        id="curr-pass"
                                        className="profil-input"
                                        value={passwords.current}
                                        onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                                        placeholder="••••••••"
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
                                <label className="profil-label" htmlFor="new-pass">Kata Sandi Baru</label>
                                <div className="profil-input-wrapper">
                                    <input
                                        type={showPass.new ? "text" : "password"}
                                        id="new-pass"
                                        className="profil-input"
                                        value={passwords.new}
                                        onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                                        placeholder="Minimal 8 karakter..."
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
                                <p className="profil-help-text">Kata sandi baru harus memiliki minimal 8 karakter, mengandung minimal 1 huruf dan 1 angka.</p>
                            </div>

                            <div className="profil-form-group">
                                <label className="profil-label" htmlFor="conf-pass">Konfirmasi Kata Sandi Baru</label>
                                <div className="profil-input-wrapper">
                                    <input
                                        type={showPass.confirm ? "text" : "password"}
                                        id="conf-pass"
                                        className="profil-input"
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
                                <motion.button 
                                    type="submit" 
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="profil-btn-save cursor-pointer" 
                                    disabled={savingPassword}
                                >
                                    {savingPassword ? 'Memproses...' : 'Ubah Password'}
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>

                    {/* Full Width Assessment Summary & Personality Stats Card */}
                    <motion.div 
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="col-span-full profil-card bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-gray-100/90 hover:shadow-md transition-all mt-4"
                    >
                        <div className="flex items-center justify-between pb-4 mb-5 border-b border-gray-100 flex-wrap gap-3">
                            <div className="flex items-center gap-3.5">
                                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#E8F8FA] to-[#d0f1f7] border border-[#398FA7]/20 text-[#398FA7] flex items-center justify-center font-bold text-xl shadow-xs">
                                    📊
                                </div>
                                <div>
                                    <h3 className="font-extrabold text-gray-900 text-base sm:text-lg">Ringkasan Hasil Asesmen & Statistik Kepribadian</h3>
                                    <p className="text-xs text-gray-500 font-medium">Rangkuman aktivitas tes psikotes dan status laporan hasil evaluasi kamu.</p>
                                </div>
                            </div>
                            <motion.button
                                type="button"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => onNavigate ? onNavigate('/peserta/daftar-hasil') : window.location.href = '/peserta/daftar-hasil'}
                                className="px-4 py-2 bg-gradient-to-r from-[#5BBAD1] to-[#398FA7] hover:from-[#4caac4] hover:to-[#257393] text-white text-xs font-extrabold rounded-full shadow-xs hover:shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                            >
                                <span>📜 Lihat Hasil Tes</span>
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </motion.button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {/* Item 1: Total Tes Selesai */}
                            <motion.div 
                                whileHover={{ y: -3, boxShadow: '0 8px 20px rgba(57, 143, 167, 0.12)' }}
                                className="p-4 bg-gradient-to-br from-gray-50 to-cyan-50/40 rounded-2xl border border-gray-100/80 flex items-center gap-3.5 transition-all"
                            >
                                <div className="w-10 h-10 rounded-xl bg-white text-[#398FA7] flex items-center justify-center shrink-0 font-bold text-lg shadow-xs border border-cyan-100">
                                    📝
                                </div>
                                <div className="min-w-0 flex-1">
                                    <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider block mb-0.5">Total Tes Selesai</span>
                                    <span className="text-xs font-extrabold text-gray-800 flex items-center gap-1.5 leading-snug">
                                        <span className="px-2 py-0.5 bg-cyan-100 text-[#398FA7] text-[10px] font-extrabold rounded-md shrink-0">{testHistory.length} Tes</span>
                                        <span>{testHistory.length > 0 ? 'DISC Assessment' : 'Belum Ada Tes'}</span>
                                    </span>
                                </div>
                            </motion.div>

                            {/* Item 2: Profil Terbaru */}
                            <motion.div 
                                whileHover={{ y: -3, boxShadow: '0 8px 20px rgba(57, 143, 167, 0.12)' }}
                                className="p-4 bg-gradient-to-br from-gray-50 to-cyan-50/40 rounded-2xl border border-gray-100/80 flex items-center gap-3.5 transition-all"
                            >
                                <div className="w-10 h-10 rounded-xl bg-white text-[#398FA7] flex items-center justify-center shrink-0 font-bold text-lg shadow-xs border border-cyan-100">
                                    💡
                                </div>
                                <div className="min-w-0 flex-1">
                                    <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider block mb-0.5">Profil Terbaru</span>
                                    <span className="text-xs font-extrabold text-gray-800 leading-snug block">
                                        {testHistory[0] ? `${testHistory[0].profile_name} (${testHistory[0].dominant_profile})` : 'Belum Ada Hasil'}
                                    </span>
                                </div>
                            </motion.div>

                            {/* Item 3: Status Laporan Hasil & Waktu */}
                            <motion.div 
                                whileHover={{ y: -3, boxShadow: '0 8px 20px rgba(57, 143, 167, 0.12)' }}
                                className="p-4 bg-gradient-to-br from-gray-50 to-cyan-50/40 rounded-2xl border border-gray-100/80 flex items-center gap-3.5 transition-all"
                            >
                                <div className="w-10 h-10 rounded-xl bg-white text-[#398FA7] flex items-center justify-center shrink-0 font-bold text-lg shadow-xs border border-cyan-100">
                                    📄
                                </div>
                                <div className="min-w-0 flex-1">
                                    <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider block mb-0.5">Terakhir Dikerjakan</span>
                                    <span className="text-xs font-extrabold text-gray-800 flex items-center gap-1.5 leading-snug">
                                        <span className={`px-1.5 py-0.5 ${testHistory[0] ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'} text-[10px] font-bold rounded-md shrink-0`}>
                                            {testHistory[0] ? 'Siap' : 'Belum Ada'}
                                        </span>
                                        <span>{testHistory[0] ? (testHistory[0].created_at || testHistory[0].completed_at) : 'Belum Ada Tes'}</span>
                                    </span>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </motion.main>

            {/* Avatar Studio Modal */}
            <AvatarStudioModal 
                isOpen={isStudioOpen} 
                onClose={() => setIsStudioOpen(false)} 
                currentAvatar={avatar} 
                originalAvatar={user?.original_avatar || avatar}
                onSaveAvatar={handleSaveAvatarFromStudio} 
            />

            {/* Footer */}
            <Footer />
        </div>
    );
}
