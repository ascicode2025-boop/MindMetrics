import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '../../Component/Footer';
import Loading from '../../Component/Peserta/Loading';
import { discApi } from '../../services/api';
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

    const [validationError, setValidationError] = useState(null);

    // Elapsed Timer State (Format MM:SS)
    const [secondsElapsed, setSecondsElapsed] = useState(0);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setSecondsElapsed((prev) => prev + 1);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const formatTimer = (totalSec) => {
        const mins = Math.floor(totalSec / 60);
        const secs = totalSec % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    const isCurrentComplete = Boolean(
        currentAnswer?.most && currentAnswer?.least && currentAnswer.most !== currentAnswer.least
    );

    const handleSelect = (statementId, type) => {
        setValidationError(null);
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
        if (!isCurrentComplete) {
            setValidationError('Harap pilih 1 MOST (Paling Mirip) dan 1 LEAST (Paling Tidak Mirip) pada soal ini sebelum melanjutkan!');
            return;
        }
        setValidationError(null);
        if (currentIndex < totalQuestions - 1) {
            setCurrentIndex((prev) => prev + 1);
        } else {
            setShowConfirmSubmit(true);
        }
    };

    const handlePrev = () => {
        setValidationError(null);
        if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
    };

    const handleSubmit = () => {
        if (!isCurrentComplete) {
            setValidationError('Harap pilih 1 MOST (Paling Mirip) dan 1 LEAST (Paling Tidak Mirip) pada soal ini!');
            return;
        }
        if (completedCount < totalQuestions) {
            setValidationError(`Harap lengkapi seluruh ${totalQuestions} soal sebelum mengumpulkan. (Selesai: ${completedCount}/${totalQuestions})`);
            return;
        }
        setValidationError(null);
        setShowConfirmSubmit(true);
    };

    const [submitError, setSubmitError] = useState(null);

    const handleFinish = async () => {
        setShowConfirmSubmit(false);
        setIsLoading(true);
        setSubmitError(null);

        try {
            const response = await discApi.submit(answers);
            const result   = response.data?.result;
            if (result) {
                // Cache result in localStorage for instant display on HasilTest page
                localStorage.setItem('disc_result', JSON.stringify(result));
            }
            if (onNavigate) onNavigate('/peserta/hasil-tes');
        } catch (err) {
            console.error('Submit error:', err);
            setIsLoading(false);
            setSubmitError(
                err.response?.data?.message ||
                'Terjadi kesalahan saat mengirim jawaban. Silakan coba lagi.'
            );
        }
    };

    if (isLoading) {
        return <Loading text="AI sedang berpikir.." />;
    }

    return (
        <motion.div 
            className="soal-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >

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
            <motion.div 
                className="soal-top-logo-container"
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
            >
                <motion.div 
                    className="soal-top-logo" 
                    onClick={() => onNavigate && onNavigate('/peserta/dashboard')}
                    title="Kembali ke Dashboard"
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <img src="/Assets/LOGO.png" alt="Mind Metrics Logo" className="soal-logo-img"/>
                </motion.div>
            </motion.div>

            {/* ── Main Layout Wrapper ── */}
            <main className="soal-main-wrapper">
                
                {/* ── Top Header Section (Title, Progress & Instruction Badge) ── */}
                <motion.div 
                    className="soal-header-section"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                >
                    <div className="soal-header-left">
                        <h1 className="soal-title">Tes Kepribadian DISC</h1>
                        <div className="flex items-center gap-3 flex-wrap my-1">
                            <motion.div 
                                className="soal-subtitle"
                                key={`subtitle-${currentIndex}`}
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                Soal {currentIndex + 1} / {totalQuestions}
                            </motion.div>

                            {/* Timer Waktu Pengerjaan Widget */}
                            <div className="inline-flex items-center gap-1.5 bg-[#E8F8FA] border border-[#398FA7]/30 text-[#257393] px-3 py-0.5 rounded-full text-xs font-bold shadow-2xs">
                                <span className="animate-pulse">⏱️</span>
                                <span>Waktu: <strong className="font-mono text-xs text-[#0c233e]">{formatTimer(secondsElapsed)}</strong></span>
                            </div>
                        </div>
                        <div className="soal-progress-row">
                            <div className="soal-progress-track">
                                <motion.div 
                                    className="soal-progress-fill" 
                                    initial={false}
                                    animate={{ width: `${progressPercentage}%` }}
                                    transition={{ duration: 0.5, ease: "easeOut" }}
                                />
                            </div>
                            <motion.span 
                                className="soal-progress-percent"
                                key={`pct-${progressPercentage}`}
                                initial={{ scale: 1.3, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.3 }}
                            >
                                {progressPercentage}%
                            </motion.span>
                        </div>
                    </div>

                    <motion.div 
                        className="bg-white/80 backdrop-blur-md border border-slate-200 shadow-sm rounded-2xl p-4 sm:p-5 mt-6 mb-4 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left"
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200 }}
                    >
                        <div className="w-12 h-12 shrink-0 bg-blue-50 text-[#257393] rounded-full flex items-center justify-center border border-blue-100 shadow-inner">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <h3 className="text-[#0c233e] font-bold text-sm sm:text-base mb-1">Panduan Pengisian:</h3>
                            <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                                Untuk setiap nomor, pilih <strong className="text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">SATU MOST</strong> (paling menggambarkan dirimu) 
                                dan <strong className="text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded">SATU LEAST</strong> (paling tidak menggambarkan dirimu).
                            </p>
                        </div>
                    </motion.div>
                </motion.div>

                {/* ── White Main Question Card ── */}
                <AnimatePresence mode="wait">
                <motion.div 
                    className="soal-main-card" 
                    key={currentQuestion.id}
                    initial={{ opacity: 0, x: 40, scale: 0.97 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -40, scale: 0.97 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                >
                    {/* Validation Warning Alert */}
                    <AnimatePresence>
                        {validationError && (
                            <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                className="bg-amber-50 border-2 border-amber-400 text-amber-900 rounded-xl p-3.5 mb-4 text-xs sm:text-sm font-bold flex items-center justify-between shadow-md"
                            >
                                <div className="flex items-center gap-2">
                                    <span className="text-lg">⚠️</span>
                                    <span>{validationError}</span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setValidationError(null)}
                                    className="text-amber-700 hover:text-amber-900 font-extrabold text-sm ml-2 cursor-pointer border-none bg-transparent"
                                >
                                    ✕
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>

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
                                <motion.div 
                                    key={stmt.id} 
                                    className={`soal-table-row${isMost ? ' row-most' : ''}${isLeast ? ' row-least' : ''}`}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: currentStatements.indexOf(stmt) * 0.07 }}
                                    whileHover={{ backgroundColor: 'rgba(37, 115, 147, 0.04)', transition: { duration: 0.15 } }}
                                >
                                    <div className="soal-statement-text">
                                        {stmt.text}
                                    </div>

                                    {/* MOST Radio Button */}
                                    <div className="soal-radio-cell">
                                        <motion.button
                                            type="button"
                                            onClick={() => handleSelect(stmt.id, 'most')}
                                            className={`soal-radio-circle${isMost ? ' active-most' : ''}`}
                                            title="Pilih MOST (Paling Mirip)"
                                            whileHover={{ scale: 1.15 }}
                                            whileTap={{ scale: 0.85 }}
                                        >
                                            {isMost && (
                                                <motion.span 
                                                    className="soal-radio-inner-dot" 
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                                                />
                                            )}
                                        </motion.button>
                                    </div>

                                    {/* LEAST Radio Button */}
                                    <div className="soal-radio-cell">
                                        <motion.button
                                            type="button"
                                            onClick={() => handleSelect(stmt.id, 'least')}
                                            className={`soal-radio-circle${isLeast ? ' active-least' : ''}`}
                                            title="Pilih LEAST (Paling Tidak Mirip)"
                                            whileHover={{ scale: 1.15 }}
                                            whileTap={{ scale: 0.85 }}
                                        >
                                            {isLeast && (
                                                <motion.span 
                                                    className="soal-radio-inner-dot" 
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                                                />
                                            )}
                                        </motion.button>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Card Footer Button */}
                    <div className="soal-card-footer">
                        <div className="soal-footer-nav-left">
                            {currentIndex > 0 && (
                                <motion.button
                                    type="button"
                                    onClick={handlePrev}
                                    className="soal-btn-prev"
                                    whileHover={{ scale: 1.05, x: -3 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    &lt; Sebelumnya
                                </motion.button>
                            )}
                            <motion.button
                                type="button"
                                onClick={() => setShowNavDrawer(!showNavDrawer)}
                                className="soal-btn-grid-toggle"
                                title="Lihat semua nomor soal"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                📋 {completedCount}/{totalQuestions} Soal
                            </motion.button>
                        </div>

                        <div className="soal-footer-nav-right">
                            {currentIndex < totalQuestions - 1 ? (
                                <motion.button
                                    type="button"
                                    onClick={handleNext}
                                    className="soal-btn-next"
                                    whileHover={{ scale: 1.05, x: 3 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Selanjutnya &gt;
                                </motion.button>
                            ) : (
                                <motion.button
                                    type="button"
                                    onClick={handleSubmit}
                                    className="soal-btn-next"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    animate={{ boxShadow: ['0 0 0px rgba(91,186,209,0)', '0 0 14px rgba(91,186,209,0.5)', '0 0 0px rgba(91,186,209,0)'] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    Kumpulkan Hasil &gt;
                                </motion.button>
                            )}
                        </div>
                    </div>

                    {/* Optional Drawer for Navigating Questions */}
                    <AnimatePresence>
                    {showNavDrawer && (
                        <motion.div 
                            className="soal-drawer-overlay" 
                            onClick={() => setShowNavDrawer(false)}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <motion.div 
                                className="soal-drawer-card" 
                                onClick={(e) => e.stopPropagation()}
                                initial={{ y: 40, opacity: 0, scale: 0.95 }}
                                animate={{ y: 0, opacity: 1, scale: 1 }}
                                exit={{ y: 40, opacity: 0, scale: 0.95 }}
                                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                            >
                                <div className="soal-drawer-header flex items-center justify-between pb-4 border-b border-slate-100">
                                    <h3 className="text-lg font-bold text-slate-800 m-0">Daftar Nomor Soal</h3>
                                    <button 
                                        type="button" 
                                        onClick={() => setShowNavDrawer(false)}
                                        className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center font-bold transition-colors cursor-pointer border-none"
                                        title="Tutup"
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
                                            <motion.button
                                                key={q.id}
                                                type="button"
                                                onClick={() => {
                                                    setCurrentIndex(idx);
                                                    setShowNavDrawer(false);
                                                }}
                                                className={`soal-drawer-num-btn${isCurrent ? ' current' : isComplete ? ' done' : ''}`}
                                                initial={{ scale: 0.8, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                transition={{ delay: idx * 0.02 }}
                                                whileHover={{ scale: 1.12 }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                {idx + 1}
                                            </motion.button>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                    </AnimatePresence>
                </motion.div>
                </AnimatePresence>

            </main>

            {/* ── Modal Konfirmasi ── */}
            {/* ── Modal Konfirmasi ── */}
            <AnimatePresence>
            {showConfirmSubmit && (
                <motion.div 
                    className="fixed inset-0 bg-[#071626]/75 backdrop-blur-md z-[9999] flex items-center justify-center p-4 sm:p-6"
                    onClick={() => setShowConfirmSubmit(false)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div 
                        className="bg-white rounded-3xl max-w-sm w-full p-6 sm:p-7 shadow-[0_25px_60px_rgba(0,0,0,0.35)] border border-slate-100 relative overflow-hidden flex flex-col items-center text-center" 
                        onClick={(e) => e.stopPropagation()}
                        initial={{ scale: 0.85, y: 20, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: 0.85, y: 20, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 340, damping: 25 }}
                    >
                        {/* Background Soft Glow */}
                        <div className="absolute -top-16 -right-16 w-36 h-36 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

                        {/* Top Close Button */}
                        <button
                            type="button"
                            onClick={() => setShowConfirmSubmit(false)}
                            className="absolute top-4 right-4 w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center font-bold text-xs transition-colors cursor-pointer"
                            title="Tutup"
                        >
                            ✕
                        </button>

                        {/* MetricBot Mascot */}
                        <motion.div 
                            initial={{ y: 15, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                            className="w-24 h-24 mb-4 mx-auto overflow-hidden rounded-full border-4 border-slate-50 shadow-md bg-slate-50"
                        >
                            <img 
                                src="/Assets/mascot_metricbot.jpg" 
                                alt="MetricBot" 
                                className="w-full h-full object-cover object-top"
                            />
                        </motion.div>

                        <h3 className="font-extrabold text-slate-900 text-lg leading-snug mb-2">
                            Konfirmasi Pengumpulan
                        </h3>
                        
                        <p className="text-xs text-slate-500 font-medium leading-relaxed mb-6 max-w-[260px]">
                            Apakah kamu sudah yakin ingin mengirim jawaban ini? Pastikan semua soal telah terjawab dengan benar.
                        </p>

                        {submitError && (
                            <motion.div
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="w-full bg-red-50 border border-red-200 rounded-xl px-3 py-2 text-xs text-red-600 font-medium mb-2 text-center"
                            >
                                {submitError}
                            </motion.div>
                        )}
                        <div className="flex w-full gap-3 mt-2">
                            <motion.button
                                type="button"
                                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold rounded-full transition-colors cursor-pointer"
                                onClick={() => setShowConfirmSubmit(false)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Batal
                            </motion.button>
                            <motion.button
                                type="button"
                                className="flex-1 py-2.5 bg-gradient-to-r from-[#4caac4] to-[#257393] hover:from-[#3a8fa7] hover:to-[#1a5a75] text-white text-xs font-bold rounded-full shadow-md transition-all cursor-pointer"
                                onClick={handleFinish}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Ya, Yakin
                            </motion.button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
            </AnimatePresence>

            {/* ── Footer ── */}
            <Footer />
        </motion.div>
    );
}
