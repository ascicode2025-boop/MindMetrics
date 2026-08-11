import React from 'react';
import AdminLayout from '../../Component/Admin/AdminLayout';
import WelcomeBanner from '../../Component/Admin/WelcomeBanner';
import StatCards from '../../Component/Admin/StatCards';
import DiscDistributionChart from '../../Component/Admin/DiscDistributionChart';
import CompletionChart from '../../Component/Admin/CompletionChart';
import RecentParticipantsTable from '../../Component/Admin/RecentParticipantsTable';
import { auth } from '../../services/api';
import '../../../css/Admin/AdminDashboard.css';

function StarShape({ color }) {
    return (
        <svg viewBox="0 0 24 24" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={color} opacity="0.65" />
        </svg>
    );
}

export default function AdminDashboard({ onNavigate }) {
    const user = auth.getUser();

    // Data dashboard (dapat disesuaikan dengan data real dari API nanti)
    const statsData = {
        total: 100,
        completed: 83,
        pending: 17,
        percentage: 83,
    };

    const discData = {
        d: 34,
        i: 28,
        s: 21,
        c: 17,
    };

    const recentParticipants = [
        { id: 1, name: 'Nadine Maulia', status: 'Selesai Tes', profile: ['I', 'S'], date: '09/08/2026' },
        { id: 2, name: 'Aryanto Pratama', status: 'Belum Tes', profile: ['D', 'C'], date: '09/08/2026' },
    ];

    const handleViewAll = () => {
        if (onNavigate) {
            onNavigate('/admin/peserta', { tab: 'peserta' });
        }
    };

    return (
        <AdminLayout currentPath="/admin/dashboard" activeTab="dasbor" onNavigate={onNavigate}>
            <div className="admin-dashboard-wrapper">
                {/* Decorative Floating Background Stars (Matching Peserta Dashboard) */}
                <div className="admin-bg-star star-pos-1 star-anim-1">
                    <StarShape color="#FACC15" />
                </div>
                <div className="admin-bg-star star-pos-2 star-anim-2">
                    <StarShape color="#4ADE80" />
                </div>
                <div className="admin-bg-star star-pos-3 star-anim-3">
                    <StarShape color="#38BDF8" />
                </div>
                <div className="admin-bg-star star-pos-4 star-anim-1">
                    <StarShape color="#F87171" />
                </div>
                <div className="admin-bg-star star-pos-5 star-anim-2">
                    <StarShape color="#A855F7" />
                </div>
                <div className="admin-bg-star star-pos-6 star-anim-3">
                    <StarShape color="#FB923C" />
                </div>

                {/* 1. Welcome Banner */}
                <WelcomeBanner name={user?.name || 'Admin'} imageSrc="/Assets/iconAdminDashboard.png" />

                {/* 2. Stat Cards Grid */}
                <StatCards stats={statsData} />

                {/* 3. Charts Grid (DISC Distribution & Completion) */}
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
