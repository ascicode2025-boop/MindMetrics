import React, { useState, useEffect, useCallback } from 'react';
import AdminLayout from '../../Component/Admin/AdminLayout';
import WelcomeBanner from '../../Component/Admin/WelcomeBanner';
import StatCards from '../../Component/Admin/StatCards';
import DiscDistributionChart from '../../Component/Admin/DiscDistributionChart';
import CompletionChart from '../../Component/Admin/CompletionChart';
import RecentParticipantsTable from '../../Component/Admin/RecentParticipantsTable';
import { auth, adminApi } from '../../services/api';
import '../../../css/Admin/AdminDashboard.css';

function StarShape({ color }) {
    return (
        <svg viewBox="0 0 24 24" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={color} opacity="0.65" />
        </svg>
    );
}

export default function AdminDashboard({ onNavigate }) {
    const [user, setUser]                             = useState(() => auth.getUser());
    const [statsData,          setStatsData]          = useState({ total: 0, completed: 0, pending: 0, percentage: 0 });
    const [discData,           setDiscData]           = useState({ d: 0, i: 0, s: 0, c: 0 });
    const [recentParticipants, setRecentParticipants] = useState([]);
    const [loading,            setLoading]            = useState(true);
    const [lastRefresh,        setLastRefresh]        = useState(null);

    // Sync admin user profile state
    useEffect(() => {
        const handleUserUpdated = () => setUser(auth.getUser());
        window.addEventListener('auth_user_updated', handleUserUpdated);
        return () => window.removeEventListener('auth_user_updated', handleUserUpdated);
    }, []);

    const fetchStats = useCallback(async () => {
        try {
            const res = await adminApi.getStats();
            const { stats, disc_distribution, recent_participants } = res.data;

            setStatsData(stats);
            setDiscData(disc_distribution);
            setRecentParticipants(recent_participants || []);
            setLastRefresh(new Date());
        } catch (err) {
            console.error('Failed to fetch admin stats:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    // Initial load
    useEffect(() => {
        fetchStats();
    }, [fetchStats]);

    // Auto-refresh every 30 seconds for real-time updates
    useEffect(() => {
        const interval = setInterval(fetchStats, 30_000);
        return () => clearInterval(interval);
    }, [fetchStats]);

    const handleViewAll = () => {
        if (onNavigate) onNavigate('/admin/peserta', { tab: 'peserta' });
    };

    const timeAgo = lastRefresh
        ? `Diperbarui ${lastRefresh.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}`
        : 'Memuat...';

    return (
        <AdminLayout currentPath="/admin/dashboard" activeTab="dasbor" onNavigate={onNavigate}>
            <div className="admin-dashboard-wrapper">
                {/* Decorative Floating Stars */}
                <div className="admin-bg-star star-pos-1 star-anim-1"><StarShape color="#FACC15" /></div>
                <div className="admin-bg-star star-pos-2 star-anim-2"><StarShape color="#4ADE80" /></div>
                <div className="admin-bg-star star-pos-3 star-anim-3"><StarShape color="#38BDF8" /></div>
                <div className="admin-bg-star star-pos-4 star-anim-1"><StarShape color="#F87171" /></div>
                <div className="admin-bg-star star-pos-5 star-anim-2"><StarShape color="#A855F7" /></div>
                <div className="admin-bg-star star-pos-6 star-anim-3"><StarShape color="#FB923C" /></div>

                {/* Real-time refresh indicator */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '8px' }}>
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: '6px',
                        background: '#f0fdf4', border: '1px solid #bbf7d0',
                        borderRadius: '999px', padding: '4px 12px',
                        fontSize: '0.72rem', color: '#166534', fontWeight: 600,
                    }}>
                        <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', display: 'inline-block', animation: 'pulse 2s infinite' }} />
                        <span>{loading ? 'Memuat data...' : timeAgo}</span>
                        <button
                            onClick={fetchStats}
                            disabled={loading}
                            title="Refresh sekarang"
                            style={{
                                background: 'none', border: 'none', cursor: 'pointer',
                                padding: 0, color: '#166534', display: 'flex', alignItems: 'center',
                            }}
                        >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" />
                                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* 1. Welcome Banner */}
                <WelcomeBanner name={user?.name || 'Admin'} imageSrc="/Assets/iconAdminDashboard.png" />

                {/* 2. Stat Cards Grid */}
                <StatCards stats={statsData} />

                {/* 3. Charts Grid */}
                <div className="admin-charts-grid">
                    <DiscDistributionChart data={discData} />
                    <CompletionChart completed={statsData.completed} pending={statsData.pending} />
                </div>

                {/* 4. Recent Participants Table */}
                <RecentParticipantsTable participants={recentParticipants} onViewAll={handleViewAll} />
            </div>
        </AdminLayout>
    );
}
