<?php

namespace App\Services;

class DiscScoringService
{
    /**
     * 12 DISC Profiles definition
     * Format: dominant_code => [name, tagline, quote]
     */
    private static array $profiles = [
        'D'  => ['THE DRIVER',         'Pemimpin yang Bergerak',          'Saya tahu apa yang saya inginkan dan tahu cara mendapatkannya.'],
        'I'  => ['THE INSPIRER',        'Jiwa Sosial yang Bersemangat',    'Hidup terlalu singkat untuk tidak bersenang-senang!'],
        'S'  => ['THE SUPPORTER',       'Tulang Punggung Tim',             'Saya ada untukmu, tidak peduli apa yang terjadi.'],
        'C'  => ['THE ANALYST',         'Sang Pemikir Kritis',             'Data tidak berbohong — saya percaya pada fakta.'],
        'DI' => ['THE ACHIEVER',        'Pemimpin Karismatik',             'Saya memimpin dengan semangat dan visi yang jelas.'],
        'DC' => ['THE STRATEGIST',      'Pemikir Strategis',               'Saya merencanakan setiap langkah dengan cermat sebelum bertindak.'],
        'ID' => ['THE PROMOTER',        'Penggerak Energi Positif',        'Saya bisa menggerakkan orang lain dengan antusias dan keyakinan.'],
        'IS' => ['THE COUNSELOR',       'Jembatan Antar Manusia',          'Saya memahami perasaan orang lain dan selalu siap membantu.'],
        'SI' => ['THE HELPER',          'Penggerak Keharmonisan',          'Kebahagiaan orang-orang di sekitar saya adalah kebahagiaan saya.'],
        'SC' => ['THE COORDINATOR',     'Penjaga Stabilitas Sistem',       'Konsistensi dan ketelitian adalah kunci kesuksesan saya.'],
        'CD' => ['THE PERFECTIONIST',   'Pencari Standar Tertinggi',       'Saya tidak berhenti sampai semuanya berjalan dengan sempurna.'],
        'CS' => ['THE QUALITY-CHECKER', 'Penjaga Kualitas Sejati',         'Detail kecil yang sering diabaikan orang lain — itulah yang saya perhatikan.'],
    ];

    /**
     * Fallback AI content per profile (used when Gemini API is unavailable)
     */
    private static array $fallbackContent = [
        'D' => [
            'about' => 'Kamu adalah pribadi yang memiliki tekad kuat dan orientasi tinggi terhadap hasil. Kamu tidak mudah menyerah ketika menghadapi tantangan, justru kamu merasa lebih bersemangat ketika tekanan semakin besar. Kepemimpinan terasa alami bagimu, dan kamu cenderung mengambil inisiatif dalam berbagai situasi tanpa menunggu arahan dari orang lain.

Kamu sangat menghargai efisiensi dan produktivitas. Ketika ada hambatan, kamu melihatnya sebagai peluang untuk menunjukkan kemampuan, bukan sebagai alasan untuk berhenti. Orang-orang di sekitarmu sering mengandalkanmu sebagai sosok yang bisa diandalkan untuk menggerakkan tim ke depan.',
            'communication' => 'Kamu berkomunikasi secara langsung, tegas, dan fokus pada tujuan. Kamu lebih menyukai diskusi yang efisien dan berbasis hasil, serta cenderung menghindari basa-basi yang tidak perlu. Orang lain mungkin menangkap gayamu sebagai "to the point" — dan itulah kekuatanmu.',
            'strengths' => [
                ['title' => 'Kepemimpinan Kuat', 'desc' => 'Mampu mengambil keputusan tegas dan menggerakkan tim menuju tujuan'],
                ['title' => 'Berorientasi Hasil', 'desc' => 'Fokus pada target dan tidak mudah teralihkan oleh hambatan'],
                ['title' => 'Keteguhan Hati', 'desc' => 'Tidak mudah menyerah dan selalu mencari solusi dalam situasi sulit'],
            ],
            'watchouts' => [
                'Terkadang terlalu agresif sehingga mengabaikan perasaan orang lain.',
                'Bisa terlihat tidak sabar ketika orang lain bergerak lebih lambat.',
                'Perlu lebih banyak mendengarkan perspektif orang lain sebelum memutuskan.',
            ],
        ],
        'I' => [
            'about' => 'Kamu adalah pribadi yang hangat, komunikatif, dan senang membangun hubungan positif dengan orang lain. Energimu yang tinggi dan antusiasme yang tulus membuat orang-orang di sekitarmu merasa nyaman dan termotivasi. Kamu memiliki kemampuan luar biasa untuk membaca suasana dan mencairkan ketegangan dengan humor atau kehangatan yang alami.

Kamu menikmati lingkungan yang dinamis dan penuh interaksi sosial. Kreativitas dan kemampuanmu untuk menginspirasi orang lain menjadikanmu aset berharga dalam tim. Kamu paling bersinar ketika dapat berbagi ide, berkolaborasi, dan membawa kegembiraan ke dalam suatu situasi.',
            'communication' => 'Kamu berkomunikasi dengan cara yang terbuka, ramah, dan penuh antusiasme. Kamu mudah membangun hubungan dengan siapa pun dan sering menggunakan humor serta cerita untuk menyampaikan pesan. Orang lain merasa senang berbicara denganmu karena energimu yang positif dan kemampuanmu mendengarkan.',
            'strengths' => [
                ['title' => 'Komunikatif', 'desc' => 'Mudah membangun hubungan dan mencairkan suasana dengan orang lain'],
                ['title' => 'Inspiratif', 'desc' => 'Mampu memotivasi dan membangkitkan semangat orang di sekitarnya'],
                ['title' => 'Optimis', 'desc' => 'Selalu melihat sisi positif dan membawa energi yang menyenangkan'],
            ],
            'watchouts' => [
                'Terkadang terlalu banyak berbicara sehingga kurang fokus pada detail penting.',
                'Dapat mudah teralihkan oleh interaksi sosial saat perlu berkonsentrasi.',
                'Perlu memperhatikan komitmen yang dibuat agar tidak mengecewakan orang lain.',
            ],
        ],
        'S' => [
            'about' => 'Kamu adalah pribadi yang stabil, sabar, dan dapat diandalkan oleh orang-orang di sekitarmu. Kesetiaanmu terhadap hubungan dan komitmenmu yang tinggi membuat orang lain merasa aman berada di dekatmu. Kamu cenderung menempatkan kebutuhan orang lain di atas kebutuhan dirimu sendiri, dan ini membuat kamu menjadi sosok yang sangat dihargai dalam lingkungan kerja maupun personal.

Kamu bekerja paling baik dalam lingkungan yang stabil dan harmonis. Kamu adalah pendengar yang luar biasa dan mampu memberikan dukungan emosional yang tulus. Ketika situasi menjadi tegang, ketenangan dan kesabaranmu menjadi jangkar yang menenangkan semua orang.',
            'communication' => 'Kamu berkomunikasi dengan cara yang lembut, penuh perhatian, dan diplomatis. Kamu mendengarkan dengan sungguh-sungguh dan selalu mempertimbangkan perasaan orang lain sebelum berbicara. Orang lain merasa didengar dan dihargai ketika berbicara denganmu.',
            'strengths' => [
                ['title' => 'Dapat Diandalkan', 'desc' => 'Selalu hadir dan konsisten dalam memenuhi tanggung jawab'],
                ['title' => 'Empatik', 'desc' => 'Mampu memahami dan merasakan apa yang dirasakan orang lain'],
                ['title' => 'Pendamai', 'desc' => 'Mampu meredakan konflik dan menciptakan suasana harmonis'],
            ],
            'watchouts' => [
                'Terkadang terlalu menghindari konflik sehingga kebutuhan diri sendiri terabaikan.',
                'Bisa kesulitan beradaptasi ketika menghadapi perubahan mendadak.',
                'Perlu lebih berani menyampaikan pendapat dan batasan yang dimiliki.',
            ],
        ],
        'C' => [
            'about' => 'Kamu adalah pribadi yang analitis, teliti, dan sangat menghargai akurasi serta kualitas. Kamu memiliki kemampuan luar biasa untuk memproses informasi secara mendalam dan menemukan detail yang sering luput dari perhatian orang lain. Standar kualitas yang tinggi yang kamu pegang menjadikan hasil kerjamu selalu dapat diandalkan.

Kamu lebih menyukai fakta dan data daripada asumsi, dan kamu selalu memastikan setiap keputusan didukung oleh bukti yang kuat. Dalam lingkungan yang terstruktur dengan prosedur yang jelas, kamu benar-benar bersinar dan menghasilkan karya terbaik.',
            'communication' => 'Kamu berkomunikasi secara terstruktur, berbasis data, dan sangat hati-hati dalam memilih kata. Kamu lebih nyaman ketika diskusi berfokus pada fakta dan analisis daripada opini tanpa dasar. Kamu menghargai kejelasan dan presisi dalam setiap komunikasi.',
            'strengths' => [
                ['title' => 'Analitis', 'desc' => 'Mampu memproses informasi kompleks dan menemukan solusi tepat'],
                ['title' => 'Teliti', 'desc' => 'Memperhatikan detail penting yang sering diabaikan orang lain'],
                ['title' => 'Sistematis', 'desc' => 'Bekerja dengan metode terstruktur untuk menghasilkan kualitas terbaik'],
            ],
            'watchouts' => [
                'Terkadang terlalu perfeksionis sehingga menghambat proses pengambilan keputusan.',
                'Bisa terlihat terlalu kritis terhadap ide orang lain meskipun niatnya baik.',
                'Perlu lebih berani mengambil risiko dan bertindak meski data belum sempurna.',
            ],
        ],
        'DI' => [
            'about' => 'Kamu adalah perpaduan sempurna antara ketegasan seorang pemimpin dan karisma seorang komunikator. Kamu tahu apa yang kamu inginkan dan kamu tahu cara menginspirasi orang lain untuk bergabung dalam perjalananmu. Kombinasi antara keberanian mengambil keputusan dan kemampuan membangun hubungan menjadikanmu pemimpin yang benar-benar efektif.

Kamu bergerak cepat, berpikir besar, dan memiliki kemampuan untuk memotivasi tim dengan cara yang terasa personal bagi setiap anggotanya. Orang-orang tertarik pada energimu yang positif dan keyakinanmu yang kuat terhadap visi yang kamu pegang.',
            'communication' => 'Kamu berkomunikasi dengan percaya diri, antusias, dan persuasif. Kamu pandai menyampaikan ide besar dengan cara yang membuat orang lain merasa terlibat dan bersemangat. Kemampuanmu berbicara di depan orang banyak atau memimpin diskusi menjadikanmu sosok yang berpengaruh.',
            'strengths' => [
                ['title' => 'Kepemimpinan Karismatik', 'desc' => 'Mampu menginspirasi dan menggerakkan orang dengan visi yang kuat'],
                ['title' => 'Pengambil Keputusan Cepat', 'desc' => 'Tidak ragu bertindak saat kesempatan muncul'],
                ['title' => 'Komunikator Handal', 'desc' => 'Menyampaikan gagasan dengan cara yang memotivasi dan meyakinkan'],
            ],
            'watchouts' => [
                'Bisa terlalu impulsif dalam mengambil keputusan besar tanpa cukup mempertimbangkan risikonya.',
                'Terkadang kurang sabar dengan proses yang membutuhkan waktu dan detail.',
                'Perlu memastikan orang lain juga memiliki kesempatan untuk berkontribusi dalam diskusi.',
            ],
        ],
        'IS' => [
            'about' => 'Kamu adalah pribadi yang memiliki kehangatan luar biasa dan kemampuan unik untuk terhubung secara mendalam dengan orang lain. Kombinasi antara kemampuan sosialmu yang tinggi dan empati yang tulus menjadikanmu jembatan yang menyatukan orang-orang di sekitarmu. Kamu memiliki bakat alami untuk membuat orang lain merasa diterima dan dihargai.

Kamu menikmati lingkungan yang suportif dan kolaboratif, dan kamu sering menjadi orang yang pertama kali menyadari ketika seseorang sedang kesulitan. Kemampuanmu untuk mendengarkan tanpa menghakimi adalah hadiah yang sangat berharga bagi orang-orang di sekitarmu.',
            'communication' => 'Kamu berkomunikasi dengan cara yang hangat, suportif, dan penuh perhatian. Kamu seorang pendengar aktif yang membuat orang lain merasa benar-benar didengar. Kamu sering menggunakan kata-kata penyemangat dan selalu mencari cara untuk membuat orang lain merasa nyaman.',
            'strengths' => [
                ['title' => 'Empatik & Hangat', 'desc' => 'Membuat orang lain merasa diterima dan dihargai secara tulus'],
                ['title' => 'Pembangun Hubungan', 'desc' => 'Mampu menciptakan koneksi bermakna dengan berbagai tipe orang'],
                ['title' => 'Suportif', 'desc' => 'Selalu ada untuk mendukung orang lain di saat dibutuhkan'],
            ],
            'watchouts' => [
                'Terkadang terlalu memprioritaskan kebutuhan orang lain hingga mengabaikan diri sendiri.',
                'Dapat kesulitan memberikan umpan balik kritis karena tidak ingin menyakiti perasaan orang lain.',
                'Perlu lebih berani menetapkan batasan yang sehat dalam hubungan.',
            ],
        ],
        'DC' => [
            'about' => 'Kamu adalah pemikir strategis yang menggabungkan keberanian untuk bertindak dengan ketelitian dalam merencanakan. Kamu memiliki standar yang sangat tinggi dan tidak akan puas dengan hasil yang biasa-biasa saja. Kombinasi antara orientasi hasil yang kuat dan kemampuan analitis yang mendalam menjadikanmu sangat efektif dalam situasi yang membutuhkan keputusan penting.

Kamu adalah seseorang yang memiliki visi besar dan juga memahami detail-detail yang perlu diperhatikan untuk mewujudkan visi tersebut. Kamu tidak mudah terpengaruh oleh opini orang lain jika data dan analisismu menunjukkan sebaliknya.',
            'communication' => 'Kamu berkomunikasi secara langsung dan berbasis fakta. Kamu menghargai diskusi yang efisien dan terstruktur, dengan argumen yang didukung data. Orang lain menghormatimu karena kejelasan dan ketegasan dalam setiap komunikasimu.',
            'strengths' => [
                ['title' => 'Pemikiran Strategis', 'desc' => 'Mampu melihat gambaran besar sekaligus memperhatikan detail penting'],
                ['title' => 'Standar Tinggi', 'desc' => 'Tidak puas dengan hasil biasa dan selalu mendorong menuju yang terbaik'],
                ['title' => 'Pengambil Keputusan Cerdas', 'desc' => 'Menggabungkan ketegasan dan analisis dalam setiap keputusan'],
            ],
            'watchouts' => [
                'Bisa terlihat terlalu kritis atau perfeksionis terhadap diri sendiri dan orang lain.',
                'Terkadang kesulitan mendelegasikan tugas karena ingin semua dikerjakan dengan standar tinggi.',
                'Perlu lebih menghargai kontribusi emosional dan relasional dalam tim.',
            ],
        ],
        'SC' => [
            'about' => 'Kamu adalah pribadi yang menggabungkan kesabaran dan ketelitian dengan cara yang luar biasa. Kamu bekerja secara metodis, memastikan setiap langkah dilakukan dengan benar sebelum melanjutkan ke tahap berikutnya. Kombinasi antara keteguhan S dan kecermatan C menjadikanmu sosok yang sangat dapat diandalkan dalam situasi yang membutuhkan konsistensi dan kualitas.

Kamu adalah orang yang orang lain percayakan untuk hal-hal penting karena mereka tahu kamu akan melakukannya dengan teliti dan tepat. Stabilitas dan reliabilitasmu adalah fondasi yang membuat sistem dan tim berjalan dengan baik.',
            'communication' => 'Kamu berkomunikasi dengan hati-hati, terstruktur, dan diplomatis. Kamu memilih kata-kata dengan cermat dan memastikan informasi yang kamu sampaikan akurat. Orang lain merasa nyaman berbicara denganmu karena kamu selalu memberikan respons yang thoughtful dan tidak terburu-buru.',
            'strengths' => [
                ['title' => 'Konsisten & Dapat Diandalkan', 'desc' => 'Selalu memenuhi komitmen dengan standar kualitas yang tinggi'],
                ['title' => 'Hati-hati & Cermat', 'desc' => 'Memperhatikan detail dan memastikan tidak ada yang terlewat'],
                ['title' => 'Stabil di Bawah Tekanan', 'desc' => 'Tetap tenang dan metodis bahkan dalam situasi yang penuh tekanan'],
            ],
            'watchouts' => [
                'Bisa terlalu lambat dalam mengambil keputusan karena ingin memastikan segalanya sempurna.',
                'Terkadang sulit beradaptasi dengan cepat terhadap perubahan mendadak.',
                'Perlu lebih berani mengekspresikan ide dan kreativitas.',
            ],
        ],
        'ID' => [
            'about' => 'Kamu adalah sosok yang penuh energi dengan kemampuan luar biasa untuk menggerakkan orang lain. Kombinasi antara kemampuan bersosialisasi yang tinggi dan dorongan untuk mencapai hasil menjadikanmu promotor yang efektif — kamu tidak hanya memiliki ide besar, tapi juga tahu cara menjualnya kepada orang lain.

Kamu bergerak cepat, berbicara dengan antusias, dan memiliki kemampuan untuk membuat orang lain percaya pada visi yang kamu tawarkan. Lingkungan yang dinamis dan penuh tantangan adalah tempat di mana kamu benar-benar bersinar.',
            'communication' => 'Kamu berkomunikasi dengan cara yang energik, persuasif, dan penuh semangat. Kamu pandai menggunakan cerita dan contoh nyata untuk meyakinkan orang lain. Antusiasme alamimu membuat presentasi dan diskusimu selalu menarik dan menginspirasi.',
            'strengths' => [
                ['title' => 'Persuasif & Karismatik', 'desc' => 'Mampu meyakinkan orang lain dengan antusias dan keyakinan diri'],
                ['title' => 'Energik & Dinamis', 'desc' => 'Membawa energi positif yang menggerakkan tim dan lingkungan'],
                ['title' => 'Berorientasi Peluang', 'desc' => 'Selalu melihat kemungkinan baru dan tidak takut mencoba hal baru'],
            ],
            'watchouts' => [
                'Bisa terlalu fokus pada gambaran besar hingga mengabaikan detail operasional.',
                'Terkadang terlalu optimis sehingga meremehkan tantangan nyata.',
                'Perlu lebih memperhatikan follow-through pada komitmen yang sudah dibuat.',
            ],
        ],
        'SI' => [
            'about' => 'Kamu adalah pribadi yang menciptakan keharmonisan di mana pun kamu berada. Kombinasi antara keteguhan S dan kehangatan I menjadikanmu seseorang yang tidak hanya peduli dengan hubungan, tetapi juga aktif membangun lingkungan yang positif dan suportif. Kamu adalah perekat yang menyatukan tim dan membuat semua orang merasa menjadi bagian yang berharga.

Kamu memiliki kemampuan alami untuk berempati dan juga untuk mengangkat semangat orang lain. Orang-orang di sekitarmu merasa lebih baik setelah menghabiskan waktu bersamamu karena kamu membawa ketenangan sekaligus keceriaan.',
            'communication' => 'Kamu berkomunikasi dengan cara yang hangat, mengundang, dan menyemangati. Kamu pandai mendengarkan sekaligus tahu kapan harus memberikan dorongan positif. Gaya komunikasimu membuat orang lain merasa aman untuk berbagi dan terbuka.',
            'strengths' => [
                ['title' => 'Pembangun Harmoni', 'desc' => 'Menciptakan lingkungan yang positif dan suportif bagi semua orang'],
                ['title' => 'Pendengar Empatik', 'desc' => 'Mendengarkan dengan tulus dan memahami kebutuhan emosional orang lain'],
                ['title' => 'Motivator Alami', 'desc' => 'Mampu mengangkat semangat orang lain dengan cara yang tulus'],
            ],
            'watchouts' => [
                'Bisa terlalu fokus pada hubungan sehingga mengabaikan produktivitas dan target.',
                'Terkadang menghindari keputusan sulit untuk menjaga keharmonisan.',
                'Perlu lebih berani menegaskan posisi ketika diperlukan.',
            ],
        ],
        'CD' => [
            'about' => 'Kamu adalah pencari kesempurnaan yang tidak kenal kompromi. Kombinasi antara ketelitian C dan ketegasan D menjadikanmu seseorang yang tidak hanya menetapkan standar tinggi, tetapi juga memiliki kemauan keras untuk mencapai standar tersebut. Kamu tidak mudah puas dengan hasil yang cukup baik — kamu selalu mendorong batas untuk mencapai yang terbaik.

Kemampuanmu untuk menganalisis situasi secara mendalam sekaligus mengambil tindakan tegas menjadikanmu sangat efektif dalam peran yang membutuhkan kombinasi antara pemikiran kritis dan eksekusi yang kuat.',
            'communication' => 'Kamu berkomunikasi secara tegas, berbasis data, dan sangat presisi. Kamu tidak suka basa-basi dan lebih memilih diskusi yang langsung pada inti permasalahan. Orang lain menghormati kejujuran dan ketepatan dalam setiap komunikasimu.',
            'strengths' => [
                ['title' => 'Standar Tak Tergoyahkan', 'desc' => 'Mempertahankan kualitas tertinggi dalam setiap situasi'],
                ['title' => 'Analitis & Tegas', 'desc' => 'Mampu menganalisis mendalam lalu mengambil keputusan dengan yakin'],
                ['title' => 'Problem-Solver Ulung', 'desc' => 'Menemukan solusi efektif untuk masalah yang kompleks'],
            ],
            'watchouts' => [
                'Bisa sangat kritis terhadap diri sendiri dan orang lain hingga menimbulkan tekanan berlebih.',
                'Terkadang sulit mendelegasikan karena tidak yakin orang lain akan memenuhi standar yang diinginkan.',
                'Perlu lebih menghargai proses dan usaha, tidak hanya hasil akhir.',
            ],
        ],
        'CS' => [
            'about' => 'Kamu adalah penjaga kualitas yang melakukan tugasnya dengan dedikasi penuh dan tanpa banyak basa-basi. Kombinasi antara kecermatan C dan kesetiaan S menjadikanmu seseorang yang bekerja secara konsisten, teliti, dan dapat sepenuhnya diandalkan. Kamu adalah orang yang memastikan sistem berjalan dengan baik dan standar selalu terpenuhi.

Kamu bekerja paling baik di belakang layar, memastikan setiap detail diperhatikan dan setiap proses berjalan sesuai rencana. Meskipun kamu mungkin tidak selalu berada di sorotan, kontribusimu sangat fundamental bagi keberhasilan tim secara keseluruhan.',
            'communication' => 'Kamu berkomunikasi secara hati-hati, terukur, dan selalu memastikan informasi yang kamu sampaikan akurat. Kamu lebih suka komunikasi yang substansial daripada basa-basi. Orang lain menghargai keandalan dan ketepatan informasi yang kamu berikan.',
            'strengths' => [
                ['title' => 'Dapat Diandalkan Sepenuhnya', 'desc' => 'Selalu hadir dan konsisten dalam memenuhi tanggung jawab dengan standar tinggi'],
                ['title' => 'Penjaga Kualitas', 'desc' => 'Memastikan setiap detail diperhatikan dan standar selalu terpenuhi'],
                ['title' => 'Stabil & Terorganisir', 'desc' => 'Bekerja secara metodis untuk memastikan sistem berjalan optimal'],
            ],
            'watchouts' => [
                'Bisa terlalu ragu-ragu dalam situasi yang membutuhkan keputusan cepat.',
                'Terkadang menghindari konflik yang sebenarnya perlu diselesaikan.',
                'Perlu lebih percaya diri dalam menyampaikan ide dan pendapat secara langsung.',
            ],
        ],
    ];

    /**
     * Calculate DISC scores from participant answers.
     *
     * @param array $answers Format: {questionId: {most: statementId, least: statementId}}
     * @param array $questions The discQuestions array with trait mappings
     * @return array Full scoring result
     */
    public function calculate(array $answers, array $questions): array
    {
        $mostCount  = ['D' => 0, 'I' => 0, 'S' => 0, 'C' => 0];
        $leastCount = ['D' => 0, 'I' => 0, 'S' => 0, 'C' => 0];

        // Build a map: statementId => trait
        $traitMap = [];
        foreach ($questions as $question) {
            foreach ($question['options'] as $option) {
                $traitMap[$option['id']] = $option['trait'];
            }
        }

        // Tally most and least picks
        foreach ($answers as $questionId => $pick) {
            $mostId  = $pick['most']  ?? null;
            $leastId = $pick['least'] ?? null;

            if ($mostId && isset($traitMap[$mostId])) {
                $mostCount[$traitMap[$mostId]]++;
            }
            if ($leastId && isset($traitMap[$leastId])) {
                $leastCount[$traitMap[$leastId]]++;
            }
        }

        // Raw scores: most − least
        $rawScores = [
            'D' => $mostCount['D'] - $leastCount['D'],
            'I' => $mostCount['I'] - $leastCount['I'],
            'S' => $mostCount['S'] - $leastCount['S'],
            'C' => $mostCount['C'] - $leastCount['C'],
        ];

        // Convert to percentages based on most-count only (most intuitive for display)
        $total = count($answers); // = 24
        $total = max($total, 1);

        $percentages = [
            'D' => round(($mostCount['D'] / $total) * 100, 2),
            'I' => round(($mostCount['I'] / $total) * 100, 2),
            'S' => round(($mostCount['S'] / $total) * 100, 2),
            'C' => round(($mostCount['C'] / $total) * 100, 2),
        ];

        // Determine dominant profile
        $dominantProfile = $this->determineDominantProfile($percentages, $mostCount);
        $profileData     = self::$profiles[$dominantProfile] ?? self::$profiles['I'];
        $fallback        = self::$fallbackContent[$dominantProfile] ?? self::$fallbackContent['I'];

        return [
            'score_d' => $rawScores['D'],
            'score_i' => $rawScores['I'],
            'score_s' => $rawScores['S'],
            'score_c' => $rawScores['C'],
            'percent_d' => $percentages['D'],
            'percent_i' => $percentages['I'],
            'percent_s' => $percentages['S'],
            'percent_c' => $percentages['C'],
            'dominant_profile' => $dominantProfile,
            'profile_name'     => $profileData[0],
            'profile_tagline'  => $profileData[1],
            'profile_quote'    => $profileData[2],
            'fallback'         => $fallback,
        ];
    }

    /**
     * Determine 1 or 2-letter dominant profile code.
     */
    private function determineDominantProfile(array $percentages, array $mostCount): string
    {
        // Sort by percentage descending
        arsort($percentages);
        $sorted = array_keys($percentages);
        $values = array_values($percentages);

        $first  = $sorted[0];
        $second = $sorted[1];

        $firstPct  = $values[0];
        $secondPct = $values[1];

        // Single dominant: first trait > 40% AND (first - second) > 15
        if ($firstPct >= 40 && ($firstPct - $secondPct) >= 15) {
            return $first;
        }

        // Dual profile: first + second combined
        $dualCode = $first . $second;

        // Normalize dual code order to match our profiles list
        $validProfiles = array_keys(self::$profiles);
        if (in_array($dualCode, $validProfiles)) {
            return $dualCode;
        }

        // Try reversed
        $reversedCode = $second . $first;
        if (in_array($reversedCode, $validProfiles)) {
            return $reversedCode;
        }

        // Fallback: return single dominant
        return $first;
    }

    /**
     * Get the DISC questions array (mirrors the frontend discQuestions).
     */
    public static function getQuestions(): array
    {
        return [
            ['id' => 1,  'options' => [['id' => '1a', 'trait' => 'I'], ['id' => '1b', 'trait' => 'S'], ['id' => '1c', 'trait' => 'D'], ['id' => '1d', 'trait' => 'C']]],
            ['id' => 2,  'options' => [['id' => '2a', 'trait' => 'S'], ['id' => '2b', 'trait' => 'D'], ['id' => '2c', 'trait' => 'I'], ['id' => '2d', 'trait' => 'I']]],
            ['id' => 3,  'options' => [['id' => '3a', 'trait' => 'S'], ['id' => '3b', 'trait' => 'I'], ['id' => '3c', 'trait' => 'D'], ['id' => '3d', 'trait' => 'S']]],
            ['id' => 4,  'options' => [['id' => '4a', 'trait' => 'I'], ['id' => '4b', 'trait' => 'S'], ['id' => '4c', 'trait' => 'C'], ['id' => '4d', 'trait' => 'D']]],
            ['id' => 5,  'options' => [['id' => '5a', 'trait' => 'I'], ['id' => '5b', 'trait' => 'I'], ['id' => '5c', 'trait' => 'D'], ['id' => '5d', 'trait' => 'C']]],
            ['id' => 6,  'options' => [['id' => '6a', 'trait' => 'D'], ['id' => '6b', 'trait' => 'C'], ['id' => '6c', 'trait' => 'I'], ['id' => '6d', 'trait' => 'S']]],
            ['id' => 7,  'options' => [['id' => '7a', 'trait' => 'C'], ['id' => '7b', 'trait' => 'I'], ['id' => '7c', 'trait' => 'C'], ['id' => '7d', 'trait' => 'D']]],
            ['id' => 8,  'options' => [['id' => '8a', 'trait' => 'D'], ['id' => '8b', 'trait' => 'I'], ['id' => '8c', 'trait' => 'C'], ['id' => '8d', 'trait' => 'S']]],
            ['id' => 9,  'options' => [['id' => '9a', 'trait' => 'D'], ['id' => '9b', 'trait' => 'S'], ['id' => '9c', 'trait' => 'S'], ['id' => '9d', 'trait' => 'I']]],
            ['id' => 10, 'options' => [['id' => '10a', 'trait' => 'D'], ['id' => '10b', 'trait' => 'C'], ['id' => '10c', 'trait' => 'C'], ['id' => '10d', 'trait' => 'I']]],
            ['id' => 11, 'options' => [['id' => '11a', 'trait' => 'D'], ['id' => '11b', 'trait' => 'C'], ['id' => '11c', 'trait' => 'I'], ['id' => '11d', 'trait' => 'S']]],
            ['id' => 12, 'options' => [['id' => '12a', 'trait' => 'I'], ['id' => '12b', 'trait' => 'C'], ['id' => '12c', 'trait' => 'D'], ['id' => '12d', 'trait' => 'D']]],
            ['id' => 13, 'options' => [['id' => '13a', 'trait' => 'D'], ['id' => '13b', 'trait' => 'I'], ['id' => '13c', 'trait' => 'S'], ['id' => '13d', 'trait' => 'C']]],
            ['id' => 14, 'options' => [['id' => '14a', 'trait' => 'D'], ['id' => '14b', 'trait' => 'S'], ['id' => '14c', 'trait' => 'S'], ['id' => '14d', 'trait' => 'D']]],
            ['id' => 15, 'options' => [['id' => '15a', 'trait' => 'C'], ['id' => '15b', 'trait' => 'D'], ['id' => '15c', 'trait' => 'S'], ['id' => '15d', 'trait' => 'I']]],
            ['id' => 16, 'options' => [['id' => '16a', 'trait' => 'C'], ['id' => '16b', 'trait' => 'I'], ['id' => '16c', 'trait' => 'D'], ['id' => '16d', 'trait' => 'S']]],
            ['id' => 17, 'options' => [['id' => '17a', 'trait' => 'I'], ['id' => '17b', 'trait' => 'D'], ['id' => '17c', 'trait' => 'D'], ['id' => '17d', 'trait' => 'S']]],
            ['id' => 18, 'options' => [['id' => '18a', 'trait' => 'C'], ['id' => '18b', 'trait' => 'I'], ['id' => '18c', 'trait' => 'S'], ['id' => '18d', 'trait' => 'D']]],
            ['id' => 19, 'options' => [['id' => '19a', 'trait' => 'S'], ['id' => '19b', 'trait' => 'C'], ['id' => '19c', 'trait' => 'I'], ['id' => '19d', 'trait' => 'D']]],
            ['id' => 20, 'options' => [['id' => '20a', 'trait' => 'D'], ['id' => '20b', 'trait' => 'S'], ['id' => '20c', 'trait' => 'S'], ['id' => '20d', 'trait' => 'C']]],
            ['id' => 21, 'options' => [['id' => '21a', 'trait' => 'I'], ['id' => '21b', 'trait' => 'C'], ['id' => '21c', 'trait' => 'D'], ['id' => '21d', 'trait' => 'S']]],
            ['id' => 22, 'options' => [['id' => '22a', 'trait' => 'D'], ['id' => '22b', 'trait' => 'I'], ['id' => '22c', 'trait' => 'C'], ['id' => '22d', 'trait' => 'S']]],
            ['id' => 23, 'options' => [['id' => '23a', 'trait' => 'D'], ['id' => '23b', 'trait' => 'C'], ['id' => '23c', 'trait' => 'S'], ['id' => '23d', 'trait' => 'I']]],
            ['id' => 24, 'options' => [['id' => '24a', 'trait' => 'C'], ['id' => '24b', 'trait' => 'C'], ['id' => '24c', 'trait' => 'D'], ['id' => '24d', 'trait' => 'I']]],
        ];
    }

    public static function getProfileFallback(string $profileCode): array
    {
        return self::$profiles[$profileCode] ?? self::$profiles['D'] ?? self::$fallbackContent;
    }

    public function getFallbackContent(): array
    {
        return self::$fallbackContent;
    }
}
