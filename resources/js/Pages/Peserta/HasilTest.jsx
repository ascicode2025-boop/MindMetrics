import React from 'react';
import Navbar from '../../Component/Peserta/Navbar';
import Footer from '../../Component/Footer';
import '../../../css/Footer.css';
import '../../../css/Peserta/Hasil.css';

function StarShape({ color }) {
    return (
        <svg viewBox="0 0 24 24" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={color} opacity="0.65" />
        </svg>
    );
}

// Dual Star Icon ala gambar referensi Kekuatan Utama
function DualStarIcon() {
    return (
        <svg width="42" height="42" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
            <path d="M14 3l2.4 5.2L22 9l-4 3.8 1.1 5.5-4.6-2.8-4.6 2.8 1.1-5.5-4-3.8 5.6-.8L14 3z" fill="#a4e5ee" opacity="0.9" />
            <path d="M22 13l2.4 5.2L30 19l-4 3.8 1.1 5.5-4.6-2.8-4.6 2.8 1.1-5.5-4-3.8 5.6-.8L22 13z" fill="#257393" />
        </svg>
    );
}

// Reusable SVG Pie Chart for DISC profile
function DiscPieChart({ d = 20, i = 85, s = 50, c = 13 }) {
    const total = d + i + s + c;
    const slices = [
        { label: 'D', value: d, color: '#d94335' }, // Red
        { label: 'I', value: i, color: '#f5cb42' }, // Yellow
        { label: 'S', value: s, color: '#5cae76' }, // Green
        { label: 'C', value: c, color: '#468fb7' }  // Blue
    ];

    let cumulativePercent = 0;

    const getCoordinatesForPercent = (percent) => {
        const x = Math.cos(2 * Math.PI * percent);
        const y = Math.sin(2 * Math.PI * percent);
        return [x, y];
    };

    return (
        <div className="hasil-pie-wrapper">
            <svg viewBox="-1 -1 2 2" className="hasil-pie-svg">
                {slices.map((slice, idx) => {
                    const startPercent = cumulativePercent;
                    const slicePercent = slice.value / total;
                    cumulativePercent += slicePercent;
                    const endPercent = cumulativePercent;

                    const [startX, startY] = getCoordinatesForPercent(startPercent);
                    const [endX, endY] = getCoordinatesForPercent(endPercent);
                    const largeArcFlag = slicePercent > 0.5 ? 1 : 0;

                    const pathData = [
                        `M 0 0`,
                        `L ${startX} ${startY}`,
                        `A 1 1 0 ${largeArcFlag} 1 ${endX} ${endY}`,
                        `Z`
                    ].join(' ');

                    return (
                        <path
                            key={idx}
                            d={pathData}
                            fill={slice.color}
                        />
                    );
                })}
            </svg>
        </div>
    );
}

export default function HasilTest({ onNavigate }) {
    return (
        <div className="hasil-page">
            {/* ── Background Glow & Floating Stars ── */}
            <div className="hasil-bg-glow" />
            <div className="hasil-star-wrapper star-anim-1" style={{ top: '80px', right: '35%', width: '28px', height: '28px' }}>
                <StarShape color="#FACC15" />
            </div>
            <div className="hasil-star-wrapper star-anim-2" style={{ top: '140px', right: '24%', width: '26px', height: '26px' }}>
                <StarShape color="#4ADE80" />
            </div>
            <div className="hasil-star-wrapper star-anim-3" style={{ top: '70px', right: '14%', width: '32px', height: '32px' }}>
                <StarShape color="#38BDF8" />
            </div>
            <div className="hasil-star-wrapper star-anim-1" style={{ top: '120px', right: '6%', width: '30px', height: '30px' }}>
                <StarShape color="#F87171" />
            </div>

            {/* ── Seamless Navbar (No separator line) ── */}
            <Navbar activeTab="hasil-tes" onNavigate={onNavigate} />

            {/* ── Main Content Area ── */}
            <main className="hasil-main-container">
                
                {/* Hero Result Banner */}
                <div className="hasil-hero-section">
                    <h1 className="hasil-hero-title">HASIL PROFIL DISC</h1>
                    
                    <div className="hasil-result-card">
                        <div className="hasil-result-subtitle">Kepribadianmu adalah</div>
                        <div className="hasil-result-main-trait">THE INSPIRER (IS)</div>
                        <div className="hasil-result-tagline">The People Person</div>
                    </div>

                    <p className="hasil-hero-description">
                        Kamu adalah pribadi yang hangat, komunikatif, dan senang membangun hubungan positif dengan orang lain.
                    </p>
                </div>

                {/* Middle Two Columns (Diagram DISC & Tentang Dirimu) */}
                <div className="hasil-two-col-grid">
                    
                    {/* Left Card: Diagram DISC */}
                    <div className="hasil-card hasil-chart-container">
                        <h2 className="hasil-card-title">Diagram DISC</h2>
                        
                        <DiscPieChart d={20} i={85} s={50} c={13} />

                        <div className="hasil-legend-row">
                            <div className="hasil-legend-item">
                                <span className="hasil-legend-dot" style={{ background: '#d94335' }} />
                                D 20%
                            </div>
                            <div className="hasil-legend-item">
                                <span className="hasil-legend-dot" style={{ background: '#f5cb42' }} />
                                I 85%
                            </div>
                            <div className="hasil-legend-item">
                                <span className="hasil-legend-dot" style={{ background: '#5cae76' }} />
                                S 50%
                            </div>
                            <div className="hasil-legend-item">
                                <span className="hasil-legend-dot" style={{ background: '#468fb7' }} />
                                C 13%
                            </div>
                        </div>
                    </div>

                    {/* Right Card: Tentang Dirimu */}
                    <div className="hasil-card">
                        <div className="hasil-about-wrapper">
                            <div className="hasil-about-content">
                                <h2 className="hasil-card-title">TENTANG DIRIMU</h2>
                                <p className="hasil-about-text">
                                    Kamu cenderung menjadi pribadi yang mudah bergaul, antusias, dan peduli terhadap hubungan dengan orang lain. Kamu menikmati lingkungan yang suportif dan nyaman, serta cenderung membawa energi positif dalam sebuah kelompok.
                                </p>
                                <p className="hasil-about-text">
                                    Kamu juga memiliki kecenderungan untuk menjaga keharmonisan dan mempertimbangkan perasaan orang lain sebelum bertindak.
                                </p>
                            </div>
                            <img 
                                src="/Assets/PrempuanKanan.png" 
                                alt="Ilustrasi Peserta" 
                                className="hasil-about-img"
                            />
                        </div>
                    </div>

                </div>

                {/* Section 3: Kekuatan Utama */}
                <div className="hasil-section-header">
                    KEKUATAN UTAMA
                </div>

                <div className="hasil-strengths-grid">
                    {/* Strength 1 */}
                    <div className="hasil-strength-card">
                        <DualStarIcon />
                        <div className="hasil-strength-body">
                            <h3 className="hasil-strength-title">Komunikatif</h3>
                            <p className="hasil-strength-desc">Mudah membangun hubungan dengan orang lain</p>
                        </div>
                    </div>

                    {/* Strength 2 */}
                    <div className="hasil-strength-card">
                        <DualStarIcon />
                        <div className="hasil-strength-body">
                            <h3 className="hasil-strength-title">Suportif</h3>
                            <p className="hasil-strength-desc">Senang membantu dan mendukung orang lain</p>
                        </div>
                    </div>

                    {/* Strength 3 */}
                    <div className="hasil-strength-card">
                        <DualStarIcon />
                        <div className="hasil-strength-body">
                            <h3 className="hasil-strength-title">Optimis</h3>
                            <p className="hasil-strength-desc">Melihat sisi positif dalam berbagai situasi</p>
                        </div>
                    </div>
                </div>

                {/* Section 4: Bottom Grid */}
                <div className="hasil-bottom-grid">
                    {/* Gaya Komunikasi */}
                    <div className="hasil-accent-card">
                        <h3 className="hasil-accent-card-title">GAYA KOMUNIKASI</h3>
                        <div className="hasil-subhead-row">
                            <span>💬</span>
                            <span>Hangat &amp; Persuasif</span>
                        </div>
                        <p className="hasil-accent-text">
                            Kamu cenderung berkomunikasi dengan cara yang ramah dan terbuka. Kamu mudah menunjukkan antusiasme dan membangun hubungan sebelum menyampaikan pendapat atau mengajak orang lain.
                        </p>
                    </div>

                    {/* Hal Yang Perlu Diperhatikan */}
                    <div className="hasil-accent-card">
                        <div className="hasil-accent-card-title">
                            <span>HAL YANG PERLU DIPERHATIKAN</span>
                            <span className="hasil-alert-icon-badge">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="12" cy="12" r="11" fill="#e74c3c" />
                                    <path d="M12 7v6M12 16.5h.01" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
                                </svg>
                            </span>
                        </div>
                        <ul className="hasil-bullets-list">
                            <li>Terkadang terlalu mempertimbangkan pendapat orang lain.</li>
                            <li>Dapat menghindari konflik demi menjaga hubungan tetap harmonis.</li>
                            <li>Perlu memastikan keputusan tetap fokus pada tujuan.</li>
                        </ul>
                    </div>
                </div>

                {/* Section 5: Persentase DISC Mu */}
                <div className="hasil-section-header" style={{ marginTop: '48px', marginBottom: '28px' }}>
                    PERSENTASE DISC MU
                </div>

                <div className="hasil-disc-percent-container">
                    {/* Row 1: D Dominance */}
                    <div className="hasil-disc-row">
                        <div className="hasil-disc-left">
                            <div className="hasil-disc-circle circle-red" />
                            <div className="hasil-disc-info">
                                <div className="hasil-disc-trait-title">
                                    <span className="trait-letter">D</span> Dominance
                                </div>
                                <div className="hasil-disc-trait-sub">Tegas · Berani · Berorientasi hasil</div>
                            </div>
                        </div>
                        <div className="hasil-disc-right">
                            <div className="hasil-disc-bar-track">
                                <div className="hasil-disc-bar-fill" style={{ width: '20%' }} />
                            </div>
                            <span className="hasil-disc-percent-text">20%</span>
                        </div>
                    </div>

                    {/* Row 2: I Influence */}
                    <div className="hasil-disc-row">
                        <div className="hasil-disc-left">
                            <div className="hasil-disc-circle circle-yellow" />
                            <div className="hasil-disc-info">
                                <div className="hasil-disc-trait-title">
                                    <span className="trait-letter">I</span> Influence
                                </div>
                                <div className="hasil-disc-trait-sub">Antusias · Komunikatif · Persuasif</div>
                            </div>
                        </div>
                        <div className="hasil-disc-right">
                            <div className="hasil-disc-bar-track">
                                <div className="hasil-disc-bar-fill" style={{ width: '85%' }} />
                            </div>
                            <span className="hasil-disc-percent-text">85%</span>
                        </div>
                    </div>

                    {/* Row 3: S Steadiness */}
                    <div className="hasil-disc-row">
                        <div className="hasil-disc-left">
                            <div className="hasil-disc-circle circle-green" />
                            <div className="hasil-disc-info">
                                <div className="hasil-disc-trait-title">
                                    <span className="trait-letter">S</span> Steadiness
                                </div>
                                <div className="hasil-disc-trait-sub">Sabar · Suportif · Konsisten</div>
                            </div>
                        </div>
                        <div className="hasil-disc-right">
                            <div className="hasil-disc-bar-track">
                                <div className="hasil-disc-bar-fill" style={{ width: '50%' }} />
                            </div>
                            <span className="hasil-disc-percent-text">50%</span>
                        </div>
                    </div>

                    {/* Row 4: C Conscientiousness */}
                    <div className="hasil-disc-row">
                        <div className="hasil-disc-left">
                            <div className="hasil-disc-circle circle-blue" />
                            <div className="hasil-disc-info">
                                <div className="hasil-disc-trait-title">
                                    <span className="trait-letter">C</span> Conscientiousness
                                </div>
                                <div className="hasil-disc-trait-sub">Analitis · Teliti · Sistematis</div>
                            </div>
                        </div>
                        <div className="hasil-disc-right">
                            <div className="hasil-disc-bar-track">
                                <div className="hasil-disc-bar-fill" style={{ width: '13%' }} />
                            </div>
                            <span className="hasil-disc-percent-text">13%</span>
                        </div>
                    </div>

                    {/* Download PDF Button */}
                    <div className="hasil-pdf-btn-wrapper">
                        <button
                            type="button"
                            className="hasil-btn-pdf"
                            onClick={() => {
                                if (onNavigate) onNavigate('/peserta/hasil-pdf');
                            }}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            <span>Unduh PDF</span>
                        </button>
                    </div>
                </div>

            </main>

            {/* ── Footer ── */}
            <Footer />
        </div>
    );
}
