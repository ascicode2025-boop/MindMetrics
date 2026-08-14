import { useState, useEffect, useRef, useCallback } from 'react';
import { auth } from '../services/api';
import Swal from 'sweetalert2';

/**
 * Custom Hook for tracking inactivity & executing auto-logout for Admin security.
 * @param {number} timeoutMs - Total allowed idle time in ms (default 15 minutes = 900,000ms)
 * @param {number} warningMs - Time before timeout to show warning in ms (default 60 seconds = 60,000ms)
 * @param {function} onNavigate - Optional router navigation callback
 */
export function useIdleTimer({
    timeoutMs = 24 * 60 * 60 * 1000, // 24 Hours (No logout interrupt during judging/demo)
    warningMs = 60 * 1000,
    onNavigate
} = {}) {
    const [isIdleWarning, setIsIdleWarning] = useState(false);
    const [secondsLeft, setSecondsLeft]     = useState(Math.floor(warningMs / 1000));

    const lastActivityRef  = useRef(Date.now());
    const warningTimerRef = useRef(null);
    const logoutTimerRef  = useRef(null);
    const countdownRef    = useRef(null);

    const performLogout = useCallback(() => {
        // Clear all timers
        if (warningTimerRef.current) clearTimeout(warningTimerRef.current);
        if (logoutTimerRef.current)  clearTimeout(logoutTimerRef.current);
        if (countdownRef.current)    clearInterval(countdownRef.current);

        setIsIdleWarning(false);
        auth.logout();

        Swal.fire({
            icon: 'warning',
            title: 'Sesi Berakhir Demi Keamanan',
            text: 'Anda telah dikeluarkan secara otomatis karena tidak ada aktivitas selama 15 menit.',
            confirmButtonColor: '#398FA7',
            confirmButtonText: 'Masuk Kembali',
            customClass: { popup: 'rounded-3xl' },
            allowOutsideClick: false,
        }).then(() => {
            if (onNavigate) {
                onNavigate('/login');
            } else {
                window.location.href = '/login';
            }
        });
    }, [onNavigate]);

    const extendSession = useCallback(() => {
        lastActivityRef.current = Date.now();
        setIsIdleWarning(false);
        setSecondsLeft(Math.floor(warningMs / 1000));
        if (countdownRef.current) clearInterval(countdownRef.current);
        startTimers();
    }, [warningMs]);

    const startTimers = useCallback(() => {
        if (warningTimerRef.current) clearTimeout(warningTimerRef.current);
        if (logoutTimerRef.current)  clearTimeout(logoutTimerRef.current);
        if (countdownRef.current)    clearInterval(countdownRef.current);

        const timeUntilWarning = timeoutMs - warningMs;

        warningTimerRef.current = setTimeout(() => {
            setIsIdleWarning(true);
            setSecondsLeft(Math.floor(warningMs / 1000));

            countdownRef.current = setInterval(() => {
                setSecondsLeft(prev => {
                    if (prev <= 1) {
                        clearInterval(countdownRef.current);
                        performLogout();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }, timeUntilWarning);

        logoutTimerRef.current = setTimeout(() => {
            performLogout();
        }, timeoutMs);
    }, [timeoutMs, warningMs, performLogout]);

    useEffect(() => {
        const events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];

        const handleUserActivity = () => {
            // Only reset if warning is NOT active yet (to avoid resetting while warning modal is shown)
            if (!isIdleWarning) {
                const now = Date.now();
                // Throttle reset calls to max once every 2 seconds
                if (now - lastActivityRef.current > 2000) {
                    lastActivityRef.current = now;
                    startTimers();
                }
            }
        };

        events.forEach(evt => window.addEventListener(evt, handleUserActivity, { passive: true }));
        startTimers();

        return () => {
            events.forEach(evt => window.removeEventListener(evt, handleUserActivity));
            if (warningTimerRef.current) clearTimeout(warningTimerRef.current);
            if (logoutTimerRef.current)  clearTimeout(logoutTimerRef.current);
            if (countdownRef.current)    clearInterval(countdownRef.current);
        };
    }, [isIdleWarning, startTimers]);

    return {
        isIdleWarning,
        secondsLeft,
        extendSession,
        performLogout,
    };
}
