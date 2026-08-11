import React, { useState, useEffect, useRef } from 'react';
import AdminLayout from '../../Component/Admin/AdminLayout';
import { PdfCoverPage, PdfReportPage } from '../../Component/Peserta/Pdf';
import '../../../css/Admin/AdminHasilPdf.css';

function StarShape({ color }) {
    return (
        <svg viewBox="0 0 24 24" style={{ width: '100%', height: '100%' }}>
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill={color} opacity="0.65" />
        </svg>
    );
}

export default function AdminHasilPdf({ pageData = {}, onNavigate }) {
    const participant = pageData.participant || {
        name: 'Nadine Maulia',
        date: '09/08/2026',
        profile: ['I', 'S'],
        status: 'Selesai Tes'
    };

    const [pdfUrl, setPdfUrl]             = useState(null);
    const [isGenerating, setIsGenerating] = useState(true);
    const [errorMsg, setErrorMsg]         = useState(null);
    const [showSuccess, setShowSuccess]   = useState(false);

    const page1Ref = useRef(null);
    const page2Ref = useRef(null);

    useEffect(() => {
        const timer = setTimeout(async () => {
            try {
                const html2canvas = (await import('html2canvas')).default;
                const { jsPDF }   = await import('jspdf');

                const canvasOpt = {
                    scale:       2,
                    useCORS:     true,
                    logging:     false,
                    width:       794,
                    height:      1123,
                    windowWidth: 794,
                    windowHeight: 1123,
                };

                const canvas1 = await html2canvas(page1Ref.current, canvasOpt);
                const canvas2 = await html2canvas(page2Ref.current, canvasOpt);

                const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });

                pdf.addImage(canvas1.toDataURL('image/jpeg', 0.97), 'JPEG', 0, 0, 210, 297);
                pdf.addPage();
                pdf.addImage(canvas2.toDataURL('image/jpeg', 0.97), 'JPEG', 0, 0, 210, 297);

                const blob    = pdf.output('blob');
                const blobUrl = URL.createObjectURL(blob);
                setPdfUrl(blobUrl);
                setIsGenerating(false);
            } catch (err) {
                console.error('PDF generation error:', err);
                setErrorMsg('Gagal membuat PDF. Silakan coba lagi.');
                setIsGenerating(false);
            }
        }, 800);

        return () => clearTimeout(timer);
    }, []);

    const handleDownload = () => {
        if (!pdfUrl) return;
        const a = document.createElement('a');
        a.href     = pdfUrl;
        a.download = `Laporan_DISC_${participant.name.replace(/\s+/g, '_')}.pdf`;
        a.click();
        setShowSuccess(true);
    };

    const handleBack = () => {
        if (onNavigate) {
            onNavigate('/admin/peserta', { tab: 'peserta' });
        }
    };

    const hiddenStyle = {
        position:   'fixed',
        top:        '-9999px',
        left:       '0px',
        width:      '794px',
        zIndex:     -999,
        pointerEvents: 'none',
    };

    // Construct profile trait details based on participant profile
    const profileStr = Array.isArray(participant.profile) ? participant.profile.join('') : 'IS';
    const discDetailsMap = {
        IS: {
            trait: 'THE INSPIRER (IS)',
            tagline: 'Influence + Steadiness',
            quote: '*Pribadi yang hangat, komunikatif, dan suportif dalam membangun hubungan.*',
            summary: 'Peserta merupakan pribadi yang mudah bergaul, antusias, dan peduli terhadap hubungan dengan orang lain. Cenderung menciptakan suasana yang nyaman dan positif, serta mempertimbangkan perasaan orang lain.',
            communication: 'Cenderung terbuka, ramah, dan antusias ketika berkomunikasi dengan orang lain.',
            d: 20, i: 85, s: 50, c: 13,
        },
        DC: {
            trait: 'THE CONDUCTOR (DC)',
            tagline: 'Dominance + Conscientiousness',
            quote: '*Pribadi yang tegas, analitis, dan berorientasi pada hasil presisi.*',
            summary: 'Peserta merupakan sosok yang fokus pada pencapaian target dengan standar kualitas tinggi. Menyoroti efisiensi, fakta, dan eksekusi yang terstruktur.',
            communication: 'Langsung pada inti masalah, objektif, serta mendasarkan argumen pada data konkret.',
            d: 75, i: 20, s: 30, c: 80,
        }
    };

    const discData = discDetailsMap[profileStr] || discDetailsMap['IS'];

    return (
        <AdminLayout currentPath="/admin/peserta" activeTab="peserta" onNavigate={onNavigate}>
            <div className="admin-hasilpdf-wrapper">
                {/* Off-screen render targets for html2canvas */}
                <div style={hiddenStyle}>
                    <div ref={page1Ref}>
                        <PdfCoverPage userName={participant.name.toUpperCase()} dateStr={participant.date || '09/08/2026'} />
                    </div>
                </div>

                <div style={{ ...hiddenStyle, top: '-12000px' }}>
                    <div ref={page2Ref}>
                        <PdfReportPage
                            userName={participant.name.toUpperCase()}
                            assessmentDate={participant.date || '09 Agustus 2026'}
                            discResult={discData}
                        />
                    </div>
                </div>

                {/* Decorative Background Stars */}
                <div className="admin-bg-star star-pos-1 star-anim-1">
                    <StarShape color="#FACC15" />
                </div>
                <div className="admin-bg-star star-pos-2 star-anim-2">
                    <StarShape color="#4ADE80" />
                </div>
                <div className="admin-bg-star star-pos-3 star-anim-3">
                    <StarShape color="#38BDF8" />
                </div>

                {/* Top Action & Navigation Bar */}
                <div className="admin-hasilpdf-nav-bar">
                    <button type="button" className="admin-back-btn" onClick={handleBack}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="19" y1="12" x2="5" y2="12" />
                            <polyline points="12 19 5 12 12 5" />
                        </svg>
                        <span>Kembali ke Daftar Peserta</span>
                    </button>

                    <button
                        type="button"
                        className="admin-download-btn"
                        onClick={handleDownload}
                        disabled={isGenerating || !!errorMsg}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        <span>{isGenerating ? 'Menyiapkan...' : 'Unduh PDF'}</span>
                    </button>
                </div>

                {/* Header Info */}
                <div className="admin-hasilpdf-header">
                    <div className="admin-peserta-title-container">
                        <div className="admin-title-dash" />
                        <h1 className="admin-peserta-title">Hasil Asesmen DISC</h1>
                    </div>
                    <p className="admin-peserta-subtitle">
                        Laporan hasil asesmen peserta <strong>{participant.name}</strong> ({participant.date || '09/08/2026'}).
                    </p>
                </div>

                {/* PDF Viewer Card */}
                <div className="admin-hasilpdf-viewer-card">
                    {isGenerating && (
                        <div className="admin-hasilpdf-loading-box">
                            <div className="admin-hasilpdf-spinner" />
                            <span>Menyiapkan Dokumen PDF...</span>
                        </div>
                    )}
                    {errorMsg && (
                        <div className="admin-hasilpdf-loading-box">
                            <span style={{ color: '#e55' }}>{errorMsg}</span>
                        </div>
                    )}
                    {!isGenerating && !errorMsg && pdfUrl && (
                        <iframe
                            src={`${pdfUrl}#toolbar=1&view=FitH`}
                            className="admin-hasilpdf-iframe"
                            title="Laporan Hasil DISC"
                        />
                    )}
                </div>

                {/* Modal Sukses Download */}
                {showSuccess && (
                    <div className="admin-pdf-modal-overlay">
                        <div className="admin-pdf-modal-card">
                            <div className="admin-pdf-modal-header-line" />
                            <div className="admin-pdf-modal-body">
                                <div className="admin-pdf-modal-icon-circle">
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </div>
                                <h3>Berhasil Mengunduh PDF!</h3>
                                <p>Dokumen laporan hasil asesmen {participant.name} tersimpan.</p>
                                <button type="button" onClick={() => setShowSuccess(false)}>
                                    Oke
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
