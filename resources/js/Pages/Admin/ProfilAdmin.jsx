import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';
import AdminLayout from '../../Component/Admin/AdminLayout';
import AdminAvatarStudioModal from '../../Component/Admin/AdminAvatarStudioModal';
import { auth, authApi } from '../../services/api';

function EyeIcon({ open }) {
    return open ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
        </svg>
    ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
            <line x1="1" y1="1" x2="23" y2="23" />
        </svg>
    );
}

export default function ProfilAdmin({ onNavigate }) {
    const [user, setUser] = useState(auth.getUser() || { name: 'Admin', email: 'admin@email.com', role: 'admin' });
    const fileInputRef = useRef(null);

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
        confirm: '',
    });
    const [showPass, setShowPass] = useState({
        current: false,
        new: false,
        confirm: false,
    });
    const [savingPassword, setSavingPassword] = useState(false);

    // Sync user state when localStorage changes
    useEffect(() => {
        const handleUserUpdated = () => {
            const updated = auth.getUser();
            if (updated) {
                setUser(updated);
                setName(updated.name || '');
                setEmail(updated.email || '');
                setAvatar(updated.avatar || null);
            }
        };
        window.addEventListener('auth_user_updated', handleUserUpdated);
        return () => window.removeEventListener('auth_user_updated', handleUserUpdated);
    }, []);

    // Avatar Upload Handler via file input
    const handleAvatarChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            Swal.fire({
                icon: 'error',
                title: 'Format Berkas Salah!',
                text: 'Harap unggah berkas gambar dengan format JPG, PNG, atau WEBP.',
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' },
            });
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            Swal.fire({
                icon: 'warning',
                title: 'Ukuran Terlalu Besar!',
                text: 'Ukuran foto profil maksimal adalah 5MB.',
                confirmButtonColor: '#398FA7',
                confirmButtonText: 'Pilih Foto Lain',
                customClass: { popup: 'rounded-3xl' },
            });
            if (e.target) e.target.value = '';
            return;
        }

        const reader = new FileReader();
        reader.onloadend = async () => {
            const base64Image = reader.result;
            setAvatar(base64Image);
            auth.updateUser({ avatar: base64Image, original_avatar: base64Image });

            try {
                await authApi.updateProfile({ avatar: base64Image, original_avatar: base64Image });
            } catch (err) {
                console.error('Update avatar DB notice:', err);
            }

            Swal.fire({
                icon: 'success',
                title: 'Foto Profil Diperbarui!',
                text: 'Foto profil administrator berhasil tersimpan.',
                timer: 1800,
                showConfirmButton: false,
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' },
            });
        };
        reader.readAsDataURL(file);
    };

    // Save Avatar from Admin Studio Modal
    const handleSaveAvatarFromStudio = ({ dataUrl, originalDataUrl }) => {
        const masterOrig = originalDataUrl || dataUrl;
        setAvatar(dataUrl);
        auth.updateUser({ avatar: dataUrl, original_avatar: masterOrig });

        Swal.fire({
            icon: 'success',
            title: 'Avatar Admin Diperbarui!',
            text: 'Avatar karakter eksekutif administrator berhasil disimpan.',
            timer: 1800,
            showConfirmButton: false,
            confirmButtonColor: '#398FA7',
            customClass: { popup: 'rounded-3xl' },
        });

        // Async sync to DB
        authApi.updateProfile({ avatar: dataUrl, original_avatar: masterOrig }).catch((err) => {
            console.error('Update avatar studio notice:', err);
        });
    };

    // Remove Profile Photo Handler
    const handleRemoveAvatar = () => {
        if (!avatar) return;

        Swal.fire({
            icon: 'question',
            title: 'Hapus Foto Profil?',
            text: 'Apakah Anda yakin ingin menghapus foto profil dan kembali menggunakan inisial nama?',
            showCancelButton: true,
            confirmButtonText: 'Ya, Hapus',
            cancelButtonText: 'Batal',
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#94a3b8',
            customClass: { popup: 'rounded-3xl' },
        }).then(async (result) => {
            if (result.isConfirmed) {
                setAvatar(null);
                auth.updateUser({ avatar: null, original_avatar: null });

                try {
                    await authApi.updateProfile({ avatar: null, original_avatar: null });
                } catch (err) {
                    console.error('Remove avatar DB notice:', err);
                }

                if (fileInputRef.current) fileInputRef.current.value = '';

                Swal.fire({
                    icon: 'success',
                    title: 'Foto Dihapus',
                    text: 'Foto profil administrator berhasil dihapus.',
                    timer: 1500,
                    showConfirmButton: false,
                    customClass: { popup: 'rounded-3xl' },
                });
            }
        });
    };

    // Save Name Profile with Strict Character & Number Filtering
    const handleSaveProfile = async (e) => {
        e.preventDefault();

        // Sanitize: strip out any numbers or dangerous symbols, keep letters, spaces, dots, hyphens, commas, and apostrophes
        const cleanName = name.replace(/[^a-zA-Z\s\.\,\'\-]/g, '').trim();

        if (!cleanName) {
            Swal.fire({
                icon: 'warning',
                title: 'Nama Tidak Valid',
                text: 'Nama lengkap administrator tidak boleh kosong dan tidak boleh mengandung angka atau simbol khusus.',
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' },
            });
            return;
        }

        setSavingProfile(true);
        try {
            const res = await authApi.updateProfile({ name: cleanName });
            const updatedUser = res.data?.user || { name: cleanName };

            auth.updateUser(updatedUser);
            setUser(auth.getUser());
            setName(updatedUser.name || cleanName);

            Swal.fire({
                icon: 'success',
                title: 'Profil Diperbarui!',
                text: 'Nama administrator berhasil disimpan.',
                timer: 1800,
                showConfirmButton: false,
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' },
            });
        } catch (err) {
            console.error('Update profile error:', err);
            const errorMsg =
                err.response?.data?.errors?.name?.[0] ||
                err.response?.data?.message ||
                err.message ||
                'Gagal memperbarui profil.';
            Swal.fire({
                icon: 'error',
                title: 'Gagal Menyimpan',
                text: errorMsg,
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' },
            });
        } finally {
            setSavingProfile(false);
        }
    };

    // Change Password Handler
    const handleChangePassword = async (e) => {
        e.preventDefault();

        if (!passwords.current || !passwords.new || !passwords.confirm) {
            Swal.fire({
                icon: 'warning',
                title: 'Form Belum Lengkap',
                text: 'Harap isi seluruh kolom kata sandi saat ini dan kata sandi baru.',
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' },
            });
            return;
        }

        if (passwords.new !== passwords.confirm) {
            Swal.fire({
                icon: 'error',
                title: 'Kata Sandi Tidak Cocok',
                text: 'Konfirmasi kata sandi baru tidak sesuai.',
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' },
            });
            return;
        }

        if (passwords.new.length < 8) {
            Swal.fire({
                icon: 'warning',
                title: 'Kata Sandi Lemah',
                text: 'Kata sandi baru minimal 8 karakter.',
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' },
            });
            return;
        }

        setSavingPassword(true);
        try {
            await authApi.changePassword({
                current_password: passwords.current,
                password: passwords.new,
                password_confirmation: passwords.confirm,
            });

            // Save updated admin password for login page auto-fill info synchronization
            localStorage.setItem('admin_updated_password', passwords.new);
            auth.updateUser({ updated_password: passwords.new });
            window.dispatchEvent(new Event('admin_password_updated'));

            setPasswords({ current: '', new: '', confirm: '' });

            Swal.fire({
                icon: 'success',
                title: 'Kata Sandi Diperbarui!',
                text: 'Kata sandi akun administrator berhasil diperbarui.',
                timer: 1800,
                showConfirmButton: false,
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' },
            });
        } catch (err) {
            const errorMsg = err.response?.data?.errors?.password?.[0] || err.response?.data?.message || 'Kata sandi saat ini tidak valid.';
            Swal.fire({
                icon: 'error',
                title: 'Gagal Ubah Kata Sandi',
                text: errorMsg,
                confirmButtonColor: '#398FA7',
                customClass: { popup: 'rounded-3xl' },
            });
        } finally {
            setSavingPassword(false);
        }
    };

    return (
        <AdminLayout currentPath="/admin/profil" activeTab="profil" onNavigate={onNavigate}>
            <div className="max-w-4xl mx-auto space-y-6 pb-12">
                {/* Hidden File Input for Avatar Upload */}
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleAvatarChange}
                    accept="image/png, image/jpeg, image/webp"
                    className="hidden"
                />

                {/* Header Title Banner */}
                <motion.div
                    initial={{ opacity: 0, y: -15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-r from-[#257393] to-[#398FA7] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6"
                >
                    <div className="space-y-1.5 text-center sm:text-left z-10">
                        <span className="text-[10px] font-extrabold bg-white/20 px-3 py-1 rounded-full uppercase tracking-wider">
                            Pengaturan Sistem
                        </span>
                        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Profil Administrator</h1>
                        <p className="text-xs sm:text-sm text-cyan-100 font-medium">
                            Kelola data pribadi, foto akun, dan keamanan kata sandi administrator.
                        </p>
                    </div>

                    {/* Admin Avatar Preview in Header */}
                    <div className="relative shrink-0">
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white p-1 shadow-2xl border-4 border-white/30 overflow-hidden flex items-center justify-center">
                            {avatar ? (
                                <img src={avatar} alt={user.name} className="w-full h-full object-cover rounded-full" />
                            ) : (
                                <div className="w-full h-full rounded-full bg-gradient-to-br from-[#257393] to-[#4caac4] flex items-center justify-center text-white text-3xl font-black uppercase">
                                    {name ? name.charAt(0) : 'A'}
                                </div>
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={() => setIsStudioOpen(true)}
                            className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-white text-[#257393] shadow-md flex items-center justify-center text-sm font-bold hover:scale-110 active:scale-95 transition-all cursor-pointer border border-slate-100"
                            title="Studio Avatar Admin"
                        >
                            👑
                        </button>
                    </div>
                </motion.div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Card 1: Informasi Pribadi Administrator */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-5"
                    >
                        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                            <div className="w-10 h-10 rounded-2xl bg-cyan-50 text-[#257393] flex items-center justify-center text-xl font-bold border border-cyan-100">
                                👤
                            </div>
                            <div>
                                <h3 className="font-extrabold text-slate-900 text-base">Informasi Administrator</h3>
                                <p className="text-xs text-slate-500 font-medium">Ubah nama lengkap dan kelola foto profil</p>
                            </div>
                        </div>

                        {/* Avatar Studio Action Buttons */}
                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                            <button
                                type="button"
                                onClick={() => setIsStudioOpen(true)}
                                className="px-4 py-2 bg-gradient-to-r from-[#257393] to-[#398FA7] hover:from-[#1d5c76] hover:to-[#2c7589] text-white text-xs font-extrabold rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
                            >
                                <span>👑 Studio Avatar Eksekutif</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1"
                            >
                                <span>📤 Unggah Berkas</span>
                            </button>
                            {avatar && (
                                <button
                                    type="button"
                                    onClick={handleRemoveAvatar}
                                    className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold rounded-xl transition-all cursor-pointer"
                                >
                                    Hapus Foto
                                </button>
                            )}
                        </div>

                        <form onSubmit={handleSaveProfile} className="space-y-4 pt-2">
                            {/* Input Nama Lengkap with Real-time Filtering */}
                            <div>
                                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">Nama Lengkap Admin</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => {
                                        // Strict Real-time Filter: Block all numbers and special characters
                                        const sanitized = e.target.value.replace(/[^a-zA-Z\s]/g, '');
                                        setName(sanitized);
                                    }}
                                    placeholder="Masukkan nama lengkap admin"
                                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#257393] focus:ring-2 focus:ring-[#257393]/20 transition-all"
                                />
                                <p className="text-[11px] text-slate-400 font-medium mt-1.5 flex items-center gap-1">
                                    <span className="text-[#257393] font-bold">ℹ️</span> Hanya huruf A-Z dan spasi yang diperbolehkan (tanpa angka/simbol).
                                </p>
                            </div>

                            {/* Input Email (Read-only) */}
                            <div>
                                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">Email Administrator</label>
                                <input
                                    type="email"
                                    value={email}
                                    disabled
                                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-500 cursor-not-allowed"
                                />
                                <p className="text-[10px] text-slate-400 font-medium mt-1">Email administrator terdaftar tidak dapat diubah.</p>
                            </div>

                            {/* Role Badge */}
                            <div>
                                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">Peran Akses</label>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 text-purple-700 text-xs font-extrabold border border-purple-200">
                                    <span>👑</span> Administrator Utama
                                </span>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                disabled={savingProfile}
                                className="w-full py-3 bg-gradient-to-r from-[#257393] to-[#398FA7] hover:from-[#1d5c76] hover:to-[#2c7589] text-white text-xs font-extrabold rounded-2xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                            >
                                {savingProfile ? (
                                    <span>Memproses...</span>
                                ) : (
                                    <>
                                        <span>💾 Simpan Perubahan Profil</span>
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </motion.div>

                    {/* Card 2: Keamanan & Kata Sandi */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-5"
                    >
                        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl font-bold border border-amber-100">
                                🔒
                            </div>
                            <div>
                                <h3 className="font-extrabold text-slate-900 text-base">Keamanan Kata Sandi</h3>
                                <p className="text-xs text-slate-500 font-medium">Perbarui kata sandi secara berkala untuk menjaga akun</p>
                            </div>
                        </div>

                        <form onSubmit={handleChangePassword} className="space-y-4">
                            {/* Current Password */}
                            <div>
                                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">Kata Sandi Saat Ini</label>
                                <div className="relative">
                                    <input
                                        type={showPass.current ? 'text' : 'password'}
                                        value={passwords.current}
                                        onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                                        placeholder="••••••••"
                                        className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#257393] focus:ring-2 focus:ring-[#257393]/20 transition-all pr-10"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPass({ ...showPass, current: !showPass.current })}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                    >
                                        <EyeIcon open={showPass.current} />
                                    </button>
                                </div>
                            </div>

                            {/* New Password */}
                            <div>
                                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">Kata Sandi Baru</label>
                                <div className="relative">
                                    <input
                                        type={showPass.new ? 'text' : 'password'}
                                        value={passwords.new}
                                        onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                                        placeholder="Minimal 8 karakter"
                                        className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#257393] focus:ring-2 focus:ring-[#257393]/20 transition-all pr-10"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPass({ ...showPass, new: !showPass.new })}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                    >
                                        <EyeIcon open={showPass.new} />
                                    </button>
                                </div>
                            </div>

                            {/* Confirm New Password */}
                            <div>
                                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">Konfirmasi Kata Sandi Baru</label>
                                <div className="relative">
                                    <input
                                        type={showPass.confirm ? 'text' : 'password'}
                                        value={passwords.confirm}
                                        onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                                        placeholder="Ketik ulang kata sandi baru"
                                        className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#257393] focus:ring-2 focus:ring-[#257393]/20 transition-all pr-10"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPass({ ...showPass, confirm: !showPass.confirm })}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                    >
                                        <EyeIcon open={showPass.confirm} />
                                    </button>
                                </div>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                disabled={savingPassword}
                                className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-extrabold rounded-2xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 mt-2"
                            >
                                {savingPassword ? (
                                    <span>Memproses...</span>
                                ) : (
                                    <>
                                        <span>🔑 Perbarui Kata Sandi</span>
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>

            {/* Admin Exclusive Avatar Studio Modal */}
            <AdminAvatarStudioModal
                isOpen={isStudioOpen}
                onClose={() => setIsStudioOpen(false)}
                currentAvatar={avatar}
                originalAvatar={user?.original_avatar || avatar}
                onSaveAvatar={handleSaveAvatarFromStudio}
            />
        </AdminLayout>
    );
}
