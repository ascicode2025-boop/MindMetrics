import React from 'react';
import { motion } from 'framer-motion';

// Icons for Steps
function UserPlusIcon() {
    return (
        <svg className="w-10 h-8 md:w-12 md:h-9" viewBox="0 0 69 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M43.75 31.25C35.4062 31.25 18.75 35.4062 18.75 43.75V50H68.75V43.75C68.75 35.4062 52.0938 31.25 43.75 31.25ZM15.625 18.75V9.375H9.375V18.75H0V25H9.375V34.375H15.625V25H25V18.75M43.75 25C47.0652 25 50.2446 23.683 52.5888 21.3388C54.933 18.9946 56.25 15.8152 56.25 12.5C56.25 9.18479 54.933 6.00537 52.5888 3.66116C50.2446 1.31696 47.0652 0 43.75 0C40.4348 0 37.2554 1.31696 34.9112 3.66116C32.567 6.00537 31.25 9.18479 31.25 12.5C31.25 15.8152 32.567 18.9946 34.9112 21.3388C37.2554 23.683 40.4348 25 43.75 25Z" fill="#F4D04B"/>
        </svg>
    );
}

function ClipboardCheckIcon() {
    return (
        <svg className="w-8 h-8 md:w-10 md:h-10" viewBox="0 0 53 53" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M48.125 10.2083C46.9647 10.2083 45.8519 10.6693 45.0314 11.4897C44.2109 12.3102 43.75 13.423 43.75 14.5833V17.5H52.5V14.5833C52.5 13.423 52.0391 12.3102 51.2186 11.4897C50.3981 10.6693 49.2853 10.2083 48.125 10.2083ZM52.5 20.4167H43.75V44.4792L48.125 51.0417L52.5 44.4792V20.4167ZM0 4.375V48.125C0 49.2853 0.460936 50.3981 1.28141 51.2186C2.10188 52.0391 3.21468 52.5 4.375 52.5H36.4583C37.6187 52.5 38.7315 52.0391 39.5519 51.2186C40.3724 50.3981 40.8333 49.2853 40.8333 48.125V4.375C40.8333 3.21468 40.3724 2.10188 39.5519 1.28141C38.7315 0.460936 37.6187 0 36.4583 0H4.375C3.21468 0 2.10188 0.460936 1.28141 1.28141C0.460936 2.10188 0 3.21468 0 4.375ZM20.4167 13.125C20.4167 12.7382 20.5703 12.3673 20.8438 12.0938C21.1173 11.8203 21.4882 11.6667 21.875 11.6667H33.5417C33.9284 11.6667 34.2994 11.8203 34.5729 12.0938C34.8464 12.3673 35 12.7382 35 13.125C35 13.5118 34.8464 13.8827 34.5729 14.1562C34.2994 14.4297 33.9284 14.5833 33.5417 14.5833H21.875C21.4882 14.5833 21.1173 14.4297 20.8438 14.1562C20.5703 13.8827 20.4167 13.5118 20.4167 13.125ZM21.875 17.5C21.4882 17.5 21.1173 17.6536 20.8438 17.9271C20.5703 18.2006 20.4167 18.5716 20.4167 18.9583C20.4167 19.3451 20.5703 19.716 20.8438 19.9895C21.1173 20.263 21.4882 20.4167 21.875 20.4167H33.5417C33.9284 20.4167 34.2994 20.263 34.5729 19.9895C34.8464 19.716 35 19.3451 35 18.9583C35 18.5716 34.8464 18.2006 34.5729 17.9271C34.2994 17.6536 33.9284 17.5 33.5417 17.5H21.875ZM20.4167 32.0833C20.4167 31.6966 20.5703 31.3256 20.8438 31.0521C21.1173 30.7786 21.4882 30.625 21.875 30.625H33.5417C33.9284 30.625 34.2994 30.7786 34.5729 31.0521C34.8464 31.3256 35 31.6966 35 32.0833C35 32.4701 34.8464 32.841 34.5729 33.1145C34.2994 33.388 33.9284 33.5417 33.5417 33.5417H21.875C21.4882 33.5417 21.1173 33.388 20.8438 33.1145C20.5703 32.841 20.4167 32.4701 20.4167 32.0833ZM21.875 36.4583C21.4882 36.4583 21.1173 36.612 20.8438 36.8855C20.5703 37.159 20.4167 37.5299 20.4167 37.9167C20.4167 38.3034 20.5703 38.6744 20.8438 38.9479C21.1173 39.2214 21.4882 39.375 21.875 39.375H33.5417C33.9284 39.375 34.2994 39.2214 34.5729 38.9479C34.8464 38.6744 35 38.3034 35 37.9167C35 37.5299 34.8464 37.159 34.5729 36.8855C34.2994 36.612 33.9284 36.4583 33.5417 36.4583H21.875ZM8.75 32.0833V36.4583H13.125V32.0833H8.75ZM7.29167 29.1667H14.5833C14.9701 29.1667 15.341 29.3203 15.6145 29.5938C15.888 29.8673 16.0417 30.2382 16.0417 30.625V37.9167C16.0417 38.3034 15.888 38.6744 15.6145 38.9479C15.341 39.2214 14.9701 39.375 14.5833 39.375H7.29167C6.90489 39.375 6.53396 39.2214 6.26047 38.9479C5.98698 38.6744 5.83333 38.3034 5.83333 37.9167V30.625C5.83333 30.2382 5.98698 29.8673 6.26047 29.5938C6.53396 29.3203 6.90489 29.1667 7.29167 29.1667ZM17.0727 14.156C17.3384 13.881 17.4853 13.5126 17.482 13.1302C17.4787 12.7479 17.3253 12.3821 17.0549 12.1117C16.7846 11.8413 16.4188 11.688 16.0364 11.6846C15.654 11.6813 15.2857 11.8283 15.0106 12.094L10.2083 16.8963L8.32271 15.0106C8.04766 14.745 7.67929 14.598 7.29692 14.6013C6.91455 14.6046 6.54878 14.758 6.27839 15.0284C6.008 15.2988 5.85463 15.6645 5.85131 16.0469C5.84799 16.4293 5.99498 16.7977 6.26063 17.0727L10.2083 21.0204L17.0727 14.156Z" fill="#63A96B"/>
        </svg>
    );
}

function ProfileTargetIcon() {
    return (
        <svg className="w-10 h-10 md:w-12 md:h-12" viewBox="0 0 58 58" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.875 30.8125H25.375V34.4375H10.875V30.8125Z" fill="#BE3334"/>
            <path d="M5.4375 34.4375C6.43852 34.4375 7.25 33.626 7.25 32.625C7.25 31.624 6.43852 30.8125 5.4375 30.8125C4.43648 30.8125 3.625 31.624 3.625 32.625C3.625 33.626 4.43648 34.4375 5.4375 34.4375Z" fill="#BE3334"/>
            <path d="M23.5625 27.1875C24.5635 27.1875 25.375 26.376 25.375 25.375C25.375 24.374 24.5635 23.5625 23.5625 23.5625C22.5615 23.5625 21.75 24.374 21.75 25.375C21.75 26.376 22.5615 27.1875 23.5625 27.1875Z" fill="#BE3334"/>
            <path d="M3.625 23.5625H18.125V27.1875H3.625V23.5625ZM10.875 16.3125H25.375V19.9375H10.875V16.3125Z" fill="#BE3334"/>
            <path d="M5.4375 19.9375C6.43852 19.9375 7.25 19.126 7.25 18.125C7.25 17.124 6.43852 16.3125 5.4375 16.3125C4.43648 16.3125 3.625 17.124 3.625 18.125C3.625 19.126 4.43648 19.9375 5.4375 19.9375Z" fill="#BE3334"/>
            <path d="M54.3752 51.8375L40.9627 38.425C43.6814 34.8 45.3127 30.2687 45.3127 25.375C45.3127 13.4125 35.5252 3.625 23.5627 3.625C17.5814 3.625 11.9627 5.98125 7.79395 10.5125L10.5127 13.05C13.7752 9.24375 18.4877 7.25 23.5627 7.25C33.5314 7.25 41.6877 15.4062 41.6877 25.375C41.6877 35.3438 33.5314 43.5 23.5627 43.5C18.1252 43.5 13.0502 41.1437 9.60645 36.975L6.8877 39.3313C10.8752 44.225 17.0377 47.125 23.5627 47.125C29.3627 47.125 34.6189 44.7688 38.6064 41.1438L51.8377 54.375L54.3752 51.8375Z" fill="#BE3334"/>
        </svg>
    );
}

function RightArrowIcon() {
    return (
        <svg className="w-6 h-6 text-[#52bce3] hidden md:block shrink-0 animate-arrow-x" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
    );
}

function DownArrowIcon() {
    return (
        <svg className="w-5 h-5 text-[#3990B3] block md:hidden shrink-0 my-0.5 opacity-80 animate-arrow-y" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
    );
}

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const stepCardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.92 },
    visible: { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        transition: { duration: 0.6, type: "spring", stiffness: 110, damping: 14 }
    },
};

export default function StepsSection() {
    return (
        <motion.section 
            id="alur" 
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7 }}
            className="w-full steps-card-bg rounded-[22px] md:rounded-[30px] p-5 md:p-7 my-6 shadow-sm border border-[#C5F3EF]"
        >
            {/* Heading */}
            <motion.h2 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="section-title-disc text-center mb-6"
            >
                Ketahui Dirimu dengan 3 Langkah Sederhana:
            </motion.h2>

            {/* Steps Container */}
            <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-30px" }}
                className="flex flex-col md:flex-row items-center justify-center gap-3 sm:gap-4 md:gap-6 max-w-3xl mx-auto"
            >
                {/* Step 1 */}
                <motion.div 
                    variants={stepCardVariants}
                    whileHover={{ y: -8, scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 350, damping: 18 }}
                    className="flex flex-col w-full max-w-[160px] md:max-w-[165px] drop-shadow-md group cursor-pointer relative"
                >
                    <div className="bg-white border-t border-x border-[#9EE2EE] rounded-t-full pt-5 pb-3 px-4 flex justify-center items-center">
                        <motion.div 
                            whileHover={{ scale: 1.15, rotate: -5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="group-hover:scale-110 transition-transform duration-200"
                        >
                            <UserPlusIcon />
                        </motion.div>
                    </div>
                    <div className="bg-gradient-to-b from-[#64B9D6] to-[#3990B3] text-white rounded-b-xl p-3 text-center shadow-md group-hover:from-[#57afcd] group-hover:to-[#2e7d9d] transition-colors">
                        <h3 className="step-card-title">Registrasi</h3>
                        <p className="text-[10px] text-white/90 font-medium mt-0.5">Buat Akunmu</p>
                    </div>
                </motion.div>

                <RightArrowIcon />
                <DownArrowIcon />

                {/* Step 2 */}
                <motion.div 
                    variants={stepCardVariants}
                    whileHover={{ y: -8, scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 350, damping: 18 }}
                    className="flex flex-col w-full max-w-[160px] md:max-w-[165px] drop-shadow-md group cursor-pointer relative"
                >
                    <div className="bg-white border-t border-x border-[#9EE2EE] rounded-t-full pt-5 pb-3 px-4 flex justify-center items-center">
                        <motion.div 
                            whileHover={{ scale: 1.15, rotate: 5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="group-hover:scale-110 transition-transform duration-200"
                        >
                            <ClipboardCheckIcon />
                        </motion.div>
                    </div>
                    <div className="bg-gradient-to-b from-[#64B9D6] to-[#3990B3] text-white rounded-b-xl p-3 text-center shadow-md group-hover:from-[#57afcd] group-hover:to-[#2e7d9d] transition-colors">
                        <h3 className="step-card-title">Lakukan Tes</h3>
                        <p className="text-[10px] text-white/90 font-medium mt-0.5">Jawab 24 Soal</p>
                    </div>
                </motion.div>

                <RightArrowIcon />
                <DownArrowIcon />

                {/* Step 3 */}
                <motion.div 
                    variants={stepCardVariants}
                    whileHover={{ y: -8, scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 350, damping: 18 }}
                    className="flex flex-col w-full max-w-[160px] md:max-w-[165px] drop-shadow-md group cursor-pointer relative"
                >
                    <div className="bg-white border-t border-x border-[#9EE2EE] rounded-t-full pt-5 pb-3 px-4 flex justify-center items-center">
                        <motion.div 
                            whileHover={{ scale: 1.15, rotate: -5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="group-hover:scale-110 transition-transform duration-200"
                        >
                            <ProfileTargetIcon />
                        </motion.div>
                    </div>
                    <div className="bg-gradient-to-b from-[#64B9D6] to-[#3990B3] text-white rounded-b-xl p-3 text-center shadow-md group-hover:from-[#57afcd] group-hover:to-[#2e7d9d] transition-colors">
                        <h3 className="step-card-title">Temukan</h3>
                        <p className="text-[10px] text-white/90 font-medium mt-0.5">Profil Kepribadianmu</p>
                    </div>
                </motion.div>
            </motion.div>
        </motion.section>
    );
}
