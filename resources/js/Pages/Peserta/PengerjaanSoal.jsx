import React, { useState } from 'react';
import Footer from '../../Component/Footer';
import Loading from '../../Component/Peserta/Loading';
import '../../../css/Footer.css';
import '../../../css/Peserta/PengerjaanSoal.css';

function StarShape({ color }) {
    return (
        <svg viewBox="0 0 24 24" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={color} opacity="0.65" />
        </svg>
    );
}

// ── Data 24 Kelompok Soal Kuesioner DISC ──────────────────────────────────────
const discQuestions = [
    {
        id: 1,
        options: [
            { id: '1a', text: 'Saya mudah bergaul dan nyaman memulai percakapan dengan orang baru.', trait: 'I' },
            { id: '1b', text: 'Saya mudah percaya pada orang dan memberikan kesempatan kepada mereka.', trait: 'S' },
            { id: '1c', text: 'Saya adalah orang yang petualang dan senang mencoba pengalaman baru.', trait: 'D' },
            { id: '1d', text: 'Saya toleran terhadap perbedaan pendapat dan kebiasaan orang lain.', trait: 'C' },
        ]
    },
    {
        id: 2,
        options: [
            { id: '2a', text: 'Saya bersikap lembut ketika berbicara dan memperlakukan orang lain.', trait: 'S' },
            { id: '2b', text: 'Saya gigih dan terus berusaha meskipun menghadapi kesulitan.', trait: 'D' },
            { id: '2c', text: 'Saya suka berteman dan senang membangun hubungan dengan orang lain.', trait: 'I' },
            { id: '2d', text: 'Saya memiliki sikap yang menawan dan mudah membuat orang merasa nyaman.', trait: 'I' },
        ]
    },
    {
        id: 3,
        options: [
            { id: '3a', text: 'Saya mau menerima saran dan pendapat dari orang lain.', trait: 'S' },
            { id: '3b', text: 'Saya bersemangat ketika mengerjakan sesuatu yang saya sukai.', trait: 'I' },
            { id: '3c', text: 'Saya berpendirian teguh dan tetap mempertahankan keyakinan saya.', trait: 'D' },
            { id: '3d', text: 'Saya memiliki karakter manis dan cenderung bersikap menyenangkan kepada orang lain.', trait: 'S' },
        ]
    },
    {
        id: 4,
        options: [
            { id: '4a', text: 'Saya mampu meyakinkan orang lain ketika menyampaikan pendapat.', trait: 'I' },
            { id: '4b', text: 'Saya ramah dan mudah menunjukkan sikap bersahabat kepada orang lain.', trait: 'S' },
            { id: '4c', text: 'Saya teliti dalam memeriksa pekerjaan sebelum menyelesaikannya.', trait: 'C' },
            { id: '4d', text: 'Saya menyukai ide yang orisinil dan senang menghasilkan sesuatu yang berbeda.', trait: 'D' },
        ]
    },
    {
        id: 5,
        options: [
            { id: '5a', text: 'Saya periang dan biasanya membawa suasana positif di sekitar saya.', trait: 'I' },
            { id: '5b', text: 'Saya suka bercanda untuk mencairkan suasana dengan orang lain.', trait: 'I' },
            { id: '5c', text: 'Saya berani mengambil tindakan ketika menghadapi situasi yang menantang.', trait: 'D' },
            { id: '5d', text: 'Saya cenderung pendiam dan lebih nyaman mengamati sebelum berbicara.', trait: 'C' },
        ]
    },
    {
        id: 6,
        options: [
            { id: '6a', text: 'Saya senang bersaing dan berusaha menjadi yang terbaik dalam sesuatu yang saya kerjakan.', trait: 'D' },
            { id: '6b', text: 'Saya penuh pertimbangan sebelum mengambil keputusan penting.', trait: 'C' },
            { id: '6c', text: 'Saya ceria dan mudah menunjukkan antusiasme dalam berbagai situasi.', trait: 'I' },
            { id: '6d', text: 'Saya menyukai suasana yang harmonis dan berusaha menghindari konflik.', trait: 'S' },
        ]
    },
    {
        id: 7,
        options: [
            { id: '7a', text: 'Saya sangat teliti dan memperhatikan hal-hal kecil dalam pekerjaan.', trait: 'C' },
            { id: '7b', text: 'Saya mudah beradaptasi ketika menghadapi lingkungan atau situasi baru.', trait: 'I' },
            { id: '7c', text: 'Saya seorang pemikir yang senang mempertimbangkan berbagai kemungkinan sebelum bertindak.', trait: 'C' },
            { id: '7d', text: 'Saya bisa keras kepala ketika sudah memiliki pendapat atau keputusan sendiri.', trait: 'D' },
        ]
    },
    {
        id: 8,
        options: [
            { id: '8a', text: 'Saya berani menghadapi situasi yang sulit dan tidak mudah mundur.', trait: 'D' },
            { id: '8b', text: 'Saya senang memberi semangat kepada orang lain ketika mereka menghadapi kesulitan.', trait: 'I' },
            { id: '8c', text: 'Saya cenderung tunduk pada aturan dan keputusan yang telah ditetapkan.', trait: 'C' },
            { id: '8d', text: 'Saya mudah merasa penakut ketika menghadapi situasi yang tidak saya kenal.', trait: 'S' },
        ]
    },
    {
        id: 9,
        options: [
            { id: '9a', text: 'Saya senang berargumen dan mempertahankan pendapat yang saya yakini.', trait: 'D' },
            { id: '9b', text: 'Saya adalah pendengar yang baik ketika orang lain menceritakan masalah atau pendapatnya.', trait: 'S' },
            { id: '9c', text: 'Saya setia kepada orang-orang yang sudah dekat dengan saya.', trait: 'S' },
            { id: '9d', text: 'Saya mudah bergaul dan dapat dengan cepat berbaur dalam lingkungan baru.', trait: 'I' },
        ]
    },
    {
        id: 10,
        options: [
            { id: '10a', text: 'Saya suka memimpin dan mengambil tanggung jawab dalam suatu kelompok.', trait: 'D' },
            { id: '10b', text: 'Saya penuh perhitungan sebelum menentukan langkah yang akan saya ambil.', trait: 'C' },
            { id: '10c', text: 'Saya selalu berusaha tepat waktu dalam menyelesaikan tugas atau menghadiri kegiatan.', trait: 'C' },
            { id: '10d', text: 'Saya optimis dan percaya bahwa sesuatu akan berjalan dengan baik.', trait: 'I' },
        ]
    },
    {
        id: 11,
        options: [
            { id: '11a', text: 'Saya tidak mudah menyerah ketika menghadapi hambatan dalam mencapai tujuan.', trait: 'D' },
            { id: '11b', text: 'Saya menyukai perincian dan memastikan setiap bagian pekerjaan dikerjakan dengan baik.', trait: 'C' },
            { id: '11c', text: 'Saya terbuka terhadap ide, pengalaman, dan sudut pandang yang berbeda.', trait: 'I' },
            { id: '11d', text: 'Saya suka menolong orang lain ketika mereka membutuhkan bantuan.', trait: 'S' },
        ]
    },
    {
        id: 12,
        options: [
            { id: '12a', text: 'Saya senang membuat suasana menjadi menyenangkan bagi orang-orang di sekitar saya.', trait: 'I' },
            { id: '12b', text: 'Saya bekerja secara sistematis dengan mengikuti langkah-langkah yang teratur.', trait: 'C' },
            { id: '12c', text: 'Saya bersemangat ketika mendapatkan tantangan atau kesempatan baru.', trait: 'D' },
            { id: '12d', text: 'Saya bersikap tegas ketika harus mengambil keputusan.', trait: 'D' },
        ]
    },
    {
        id: 13,
        options: [
            { id: '13a', text: 'Saya kompetitif dan terdorong untuk mencapai hasil yang lebih baik.', trait: 'D' },
            { id: '13b', text: 'Saya suka bergaul dan menikmati kesempatan untuk bertemu banyak orang.', trait: 'I' },
            { id: '13c', text: 'Saya mudah setuju dan dapat menerima keputusan yang telah disepakati bersama.', trait: 'S' },
            { id: '13d', text: 'Saya hati-hati dalam mengambil tindakan agar tidak melakukan kesalahan.', trait: 'C' },
        ]
    },
    {
        id: 14,
        options: [
            { id: '14a', text: 'Saya percaya diri ketika menyampaikan pendapat atau mengambil keputusan.', trait: 'D' },
            { id: '14b', text: 'Saya bersikap simpatik dan berusaha memahami perasaan orang lain.', trait: 'S' },
            { id: '14c', text: 'Saya toleran terhadap perbedaan karakter dan pandangan orang lain.', trait: 'S' },
            { id: '14d', text: 'Saya berani mengambil risiko untuk mendapatkan hasil atau peluang yang lebih besar.', trait: 'D' },
        ]
    },
    {
        id: 15,
        options: [
            { id: '15a', text: 'Saya bersikap diplomatis ketika menghadapi perbedaan pendapat dengan orang lain.', trait: 'C' },
            { id: '15b', text: 'Saya pemberani dan tidak ragu menghadapi situasi yang menantang.', trait: 'D' },
            { id: '15c', text: 'Saya lembut dalam memperlakukan orang lain, bahkan ketika sedang tidak setuju.', trait: 'S' },
            { id: '15d', text: 'Saya suka berteman dan menikmati hubungan sosial dengan orang lain.', trait: 'I' },
        ]
    },
    {
        id: 16,
        options: [
            { id: '16a', text: 'Saya suka menganalisa informasi sebelum menentukan keputusan.', trait: 'C' },
            { id: '16b', text: 'Saya antusias ketika mendapatkan kesempatan untuk melakukan sesuatu yang baru.', trait: 'I' },
            { id: '16c', text: 'Saya memiliki kepribadian kuat dan tidak mudah dipengaruhi oleh orang lain.', trait: 'D' },
            { id: '16d', text: 'Saya mudah memaafkan kesalahan yang dilakukan orang lain.', trait: 'S' },
        ]
    },
    {
        id: 17,
        options: [
            { id: '17a', text: 'Saya mudah beradaptasi ketika menghadapi perubahan keadaan.', trait: 'I' },
            { id: '17b', text: 'Saya cepat bertindak ketika harus menyelesaikan suatu masalah.', trait: 'D' },
            { id: '17c', text: 'Saya berfokus pada tujuan dan berusaha menjaga perhatian sampai tujuan tercapai.', trait: 'D' },
            { id: '17d', text: 'Saya tetap tenang ketika menghadapi situasi yang penuh tekanan.', trait: 'S' },
        ]
    },
    {
        id: 18,
        options: [
            { id: '18a', text: 'Saya terorganisir dan terbiasa mengatur pekerjaan secara terstruktur.', trait: 'C' },
            { id: '18b', text: 'Saya spontan dan sering mengikuti situasi tanpa terlalu banyak perencanaan.', trait: 'I' },
            { id: '18c', text: 'Saya sabar ketika harus menunggu atau menghadapi proses yang membutuhkan waktu.', trait: 'S' },
            { id: '18d', text: 'Saya berani bertindak ketika melihat sesuatu yang perlu segera dilakukan.', trait: 'D' },
        ]
    },
    {
        id: 19,
        options: [
            { id: '19a', text: 'Saya setia kepada orang-orang yang telah mendapatkan kepercayaan saya.', trait: 'S' },
            { id: '19b', text: 'Saya lebih menyukai fakta ketika mempertimbangkan suatu informasi atau keputusan.', trait: 'C' },
            { id: '19c', text: 'Saya ekspresif dalam menunjukkan perasaan dan menyampaikan pendapat.', trait: 'I' },
            { id: '19d', text: 'Saya berpendirian dan tidak mudah mengubah keputusan yang sudah saya yakini.', trait: 'D' },
        ]
    },
    {
        id: 20,
        options: [
            { id: '20a', text: 'Saya suka tantangan dan merasa tertarik ketika menghadapi sesuatu yang sulit.', trait: 'D' },
            { id: '20b', text: 'Saya menggunakan cara yang diplomatis ketika menyelesaikan perbedaan dengan orang lain.', trait: 'S' },
            { id: '20c', text: 'Saya setia kawan dan bersedia mendukung teman ketika mereka membutuhkan saya.', trait: 'S' },
            { id: '20d', text: 'Saya suka menjaga privasi dan tidak mudah membagikan informasi pribadi kepada orang lain.', trait: 'C' },
        ]
    },
    {
        id: 21,
        options: [
            { id: '21a', text: 'Saya ramah dan mudah menunjukkan sikap bersahabat kepada orang lain.', trait: 'I' },
            { id: '21b', text: 'Saya logis dan menggunakan alasan yang masuk akal ketika mengambil keputusan.', trait: 'C' },
            { id: '21c', text: 'Saya suka memimpin ketika bekerja atau melakukan kegiatan bersama kelompok.', trait: 'D' },
            { id: '21d', text: 'Saya mudah berempati dan dapat memahami perasaan orang lain.', trait: 'S' },
        ]
    },
    {
        id: 22,
        options: [
            { id: '22a', text: 'Saya berorientasi hasil dan fokus memastikan tujuan yang ditetapkan tercapai.', trait: 'D' },
            { id: '22b', text: 'Saya bersemangat ketika mengerjakan sesuatu yang menurut saya penting.', trait: 'I' },
            { id: '22c', text: 'Saya berhati-hati sebelum mengambil keputusan agar dapat menghindari kesalahan.', trait: 'C' },
            { id: '22d', text: 'Saya konsisten dalam menjalankan tugas dan mempertahankan kualitas pekerjaan.', trait: 'S' },
        ]
    },
    {
        id: 23,
        options: [
            { id: '23a', text: 'Saya adalah seorang penggagas yang senang memunculkan ide atau cara baru.', trait: 'D' },
            { id: '23b', text: 'Saya nyaman menjadi pengikut aturan dan menjalankan prosedur yang telah ditetapkan.', trait: 'C' },
            { id: '23c', text: 'Saya tetap tenang ketika menghadapi situasi yang tidak terduga.', trait: 'S' },
            { id: '23d', text: 'Saya penuh karisma dan mampu menarik perhatian orang lain ketika berinteraksi.', trait: 'I' },
        ]
    },
    {
        id: 24,
        options: [
            { id: '24a', text: 'Saya disiplin dalam menjalankan tugas dan menyelesaikan tanggung jawab.', trait: 'C' },
            { id: '24b', text: 'Saya menyukai sesuatu yang terstruktur dan memiliki aturan atau alur yang jelas.', trait: 'C' },
            { id: '24c', text: 'Saya adalah pengambil risiko yang berani mencoba sesuatu meskipun hasilnya belum pasti.', trait: 'D' },
            { id: '24d', text: 'Saya suka bersosialisasi dan menikmati kesempatan untuk berinteraksi dengan banyak orang.', trait: 'I' },
        ]
    }
];

// ─────────────────────────────────────────────────────────────────────────────

const optionLetters = ['A', 'B', 'C', 'D'];

export default function PengerjaanSoal({ onNavigate }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
    const [showNavDrawer, setShowNavDrawer] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const totalQuestions   = discQuestions.length;
    const currentQuestion  = discQuestions[currentIndex];
    const currentAnswer    = answers[currentQuestion.id] || { most: null, least: null };
    const currentStatements = currentQuestion.options || [];

    const completedCount = Object.values(answers).filter(
        (a) => a.most && a.least && a.most !== a.least
    ).length;

    const progressPercentage = Math.round((completedCount / totalQuestions) * 100);

    const handleSelect = (statementId, type) => {
        setAnswers((prev) => {
            const prevAns = prev[currentQuestion.id] || { most: null, least: null };
            let newMost  = prevAns.most;
            let newLeast = prevAns.least;

            if (type === 'most') {
                newMost = statementId;
                if (newLeast === statementId) newLeast = null;
            } else {
                newLeast = statementId;
                if (newMost === statementId) newMost = null;
            }

            return { ...prev, [currentQuestion.id]: { most: newMost, least: newLeast } };
        });
    };

    const handleNext = () => {
        if (currentIndex < totalQuestions - 1) {
            setCurrentIndex((prev) => prev + 1);
        } else {
            setShowConfirmSubmit(true);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
    };

    const handleSubmit = () => {
        if (completedCount < totalQuestions) {
            alert(`Harap lengkapi seluruh ${totalQuestions} soal sebelum mengumpulkan.`);
            return;
        }
        setShowConfirmSubmit(true);
    };

    const handleFinish = () => {
        setShowConfirmSubmit(false);
        setIsLoading(true);
        setTimeout(() => {
            if (onNavigate) onNavigate('/peserta/hasil-tes');
        }, 2500);
    };

    if (isLoading) {
        return <Loading text="AI sedang berpikir.." />;
    }

    return (
        <div className="soal-page">

            {/* ── Background Glow & Stars (DashboardPeserta style) ── */}
            <div className="soal-bg-glow" />
            <div className="soal-star-wrapper star-anim-1" style={{ top: '60px', right: '35%', width: '28px', height: '28px' }}>
                <StarShape color="#FACC15" />
            </div>
            <div className="soal-star-wrapper star-anim-2" style={{ top: '110px', right: '25%', width: '26px', height: '26px' }}>
                <StarShape color="#4ADE80" />
            </div>
            <div className="soal-star-wrapper star-anim-3" style={{ top: '50px', right: '15%', width: '32px', height: '32px' }}>
                <StarShape color="#38BDF8" />
            </div>
            <div className="soal-star-wrapper star-anim-1" style={{ top: '95px', right: '7%', width: '30px', height: '30px' }}>
                <StarShape color="#F87171" />
            </div>
            <div className="soal-star-wrapper star-anim-2" style={{ top: '150px', right: '18%', width: '22px', height: '22px' }}>
                <StarShape color="#A855F7" />
            </div>

            {/* ── Top Logo Only (No Navbar) ── */}
            <div className="soal-top-logo-container">
                <div 
                    className="soal-top-logo" 
                    onClick={() => onNavigate && onNavigate('/peserta/dashboard')}
                    title="Kembali ke Dashboard"
                >
                    <img src="/Assets/LOGO.png" alt="Mind Metrics Logo" className="soal-logo-img"/>
                </div>
            </div>

            {/* ── Main Layout Wrapper ── */}
            <main className="soal-main-wrapper">
                
                {/* ── Top Header Section (Title, Progress & Instruction Badge) ── */}
                <div className="soal-header-section">
                    <div className="soal-header-left">
                        <h1 className="soal-title">Tes Kepribadian DISC</h1>
                        <div className="soal-subtitle">
                            Soal {currentIndex + 1} / {totalQuestions}
                        </div>
                        <div className="soal-progress-row">
                            <div className="soal-progress-track">
                                <div 
                                    className="soal-progress-fill" 
                                    style={{ width: `${progressPercentage}%` }} 
                                />
                            </div>
                            <span className="soal-progress-percent">{progressPercentage}%</span>
                        </div>
                    </div>

                    <div className="soal-instruction-badge">
                        <p className="soal-instruction-line">
                            Pilih <strong>SATU</strong> yang paling menggambarkan dirimu (<strong>MOST</strong>) dan
                        </p>
                        <p className="soal-instruction-line">
                            Pilih <strong>SATU</strong> yang paling bukan menggambarkan dirimu (<strong>LEAST</strong>)
                        </p>
                    </div>
                </div>

                {/* ── White Main Question Card ── */}
                <div className="soal-main-card" key={currentQuestion.id}>
                    
                    {/* Column Headers */}
                    <div className="soal-card-table-header">
                        <div className="soal-col-pernyataan-title">Pernyataan</div>
                        <div className="soal-col-opt-header">
                            <span className="soal-opt-title">MOST</span>
                            <span className="soal-opt-subtitle">(Paling Mirip)</span>
                        </div>
                        <div className="soal-col-opt-header">
                            <span className="soal-opt-title">LEAST</span>
                            <span className="soal-opt-subtitle">(Paling Tidak Mirip)</span>
                        </div>
                    </div>

                    <div className="soal-table-divider" />

                    {/* Statement Rows */}
                    <div className="soal-card-table-body">
                        {currentStatements.map((stmt) => {
                            const isMost  = currentAnswer.most  === stmt.id;
                            const isLeast = currentAnswer.least === stmt.id;

                            return (
                                <div 
                                    key={stmt.id} 
                                    className={`soal-table-row${isMost ? ' row-most' : ''}${isLeast ? ' row-least' : ''}`}
                                >
                                    <div className="soal-statement-text">
                                        {stmt.text}
                                    </div>

                                    {/* MOST Radio Button */}
                                    <div className="soal-radio-cell">
                                        <button
                                            type="button"
                                            onClick={() => handleSelect(stmt.id, 'most')}
                                            className={`soal-radio-circle${isMost ? ' active-most' : ''}`}
                                            title="Pilih MOST (Paling Mirip)"
                                        >
                                            {isMost && <span className="soal-radio-inner-dot" />}
                                        </button>
                                    </div>

                                    {/* LEAST Radio Button */}
                                    <div className="soal-radio-cell">
                                        <button
                                            type="button"
                                            onClick={() => handleSelect(stmt.id, 'least')}
                                            className={`soal-radio-circle${isLeast ? ' active-least' : ''}`}
                                            title="Pilih LEAST (Paling Tidak Mirip)"
                                        >
                                            {isLeast && <span className="soal-radio-inner-dot" />}
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Card Footer Button */}
                    <div className="soal-card-footer">
                        <div className="soal-footer-nav-left">
                            {currentIndex > 0 && (
                                <button
                                    type="button"
                                    onClick={handlePrev}
                                    className="soal-btn-prev"
                                >
                                    &lt; Sebelumnya
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={() => setShowNavDrawer(!showNavDrawer)}
                                className="soal-btn-grid-toggle"
                                title="Lihat semua nomor soal"
                            >
                                📋 {completedCount}/{totalQuestions} Soal
                            </button>
                        </div>

                        <div className="soal-footer-nav-right">
                            {currentIndex < totalQuestions - 1 ? (
                                <button
                                    type="button"
                                    onClick={handleNext}
                                    className="soal-btn-next"
                                >
                                    Selanjutnya &gt;
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={handleSubmit}
                                    className="soal-btn-next"
                                >
                                    Kumpulkan Hasil &gt;
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Optional Drawer for Navigating Questions */}
                    {showNavDrawer && (
                        <div className="soal-drawer-overlay" onClick={() => setShowNavDrawer(false)}>
                            <div className="soal-drawer-card" onClick={(e) => e.stopPropagation()}>
                                <div className="soal-drawer-header">
                                    <h3>Daftar Nomor Soal</h3>
                                    <button 
                                        type="button" 
                                        onClick={() => setShowNavDrawer(false)}
                                        className="soal-drawer-close"
                                    >
                                        ✕
                                    </button>
                                </div>
                                <div className="soal-drawer-grid">
                                    {discQuestions.map((q, idx) => {
                                        const ans = answers[q.id];
                                        const isComplete = ans?.most && ans?.least && ans.most !== ans.least;
                                        const isCurrent = idx === currentIndex;
                                        return (
                                            <button
                                                key={q.id}
                                                type="button"
                                                onClick={() => {
                                                    setCurrentIndex(idx);
                                                    setShowNavDrawer(false);
                                                }}
                                                className={`soal-drawer-num-btn${isCurrent ? ' current' : isComplete ? ' done' : ''}`}
                                            >
                                                {idx + 1}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

            </main>

            {/* ── Modal Konfirmasi ── */}
            {showConfirmSubmit && (
                <div className="soal-modal-overlay" onClick={() => setShowConfirmSubmit(false)}>
                    <div className="soal-modal-card" onClick={(e) => e.stopPropagation()}>
                        <div className="soal-modal-top-bar">
                            NOTIFIKASI
                        </div>
                        <div className="soal-modal-body-wrapper">
                            <p className="soal-modal-question-text">
                                Apakah kamu sudah yakin ingin<br />mengirim jawaban?
                            </p>
                            <div className="soal-modal-actions">
                                <button
                                    type="button"
                                    className="soal-modal-btn-batal"
                                    onClick={() => setShowConfirmSubmit(false)}
                                >
                                    Batal
                                </button>
                                <button
                                    type="button"
                                    className="soal-modal-btn-yakin"
                                    onClick={handleFinish}
                                >
                                    Ya, yakin
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Footer ── */}
            <Footer />
        </div>
    );
}
