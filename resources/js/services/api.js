import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

// Attach token otomatis ke setiap request
api.interceptors.request.use((config) => {
    const token = auth.getToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
    if (csrfToken) {
        config.headers['X-CSRF-TOKEN'] = csrfToken;
    }

    return config;
});

// ── Smart 401 interceptor: refresh session & retry before logout ─────────
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error) => {
    failedQueue.forEach(({ resolve, reject }) => {
        if (error) reject(error);
        else resolve();
    });
    failedQueue = [];
};

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Only handle 401 when user was previously authenticated
        if (
            error.response?.status === 401 &&
            !originalRequest._retry &&
            auth.getToken()
        ) {
            // Queue concurrent requests while refresh in progress
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                }).then(() => api(originalRequest))
                  .catch(() => Promise.reject(error));
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                // Re-establish session & refresh CSRF cookie
                await axios.get('/sanctum/csrf-cookie', { withCredentials: true });

                // Read fresh XSRF-TOKEN from cookie
                const xsrfCookie = document.cookie
                    .split('; ')
                    .find(row => row.startsWith('XSRF-TOKEN='));
                if (xsrfCookie) {
                    const freshCsrf = decodeURIComponent(xsrfCookie.split('=')[1]);
                    api.defaults.headers.common['X-XSRF-TOKEN'] = freshCsrf;
                    originalRequest.headers['X-XSRF-TOKEN'] = freshCsrf;
                }

                processQueue(null);
                return api(originalRequest);
            } catch (refreshError) {
                processQueue(refreshError);
                // Session refresh failed — token truly invalid, force logout
                auth.logout();
                window.dispatchEvent(new CustomEvent('auth_force_logout'));
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

export const authApi = {
    register:      (data) => api.post('/register', data),
    login:         (data) => api.post('/login', data),
    verifyOtp:     (data) => api.post('/verify-otp', data),
    resendOtp:     (data) => api.post('/resend-otp', data),
    forgotPassword:(data) => api.post('/forgot-password', data),
    resetPassword: (data) => api.post('/reset-password', data),
    updateProfile: (data) => api.post('/profile', data),
    changePassword:(data) => api.post('/change-password', data),
    logout:        ()     => api.post('/logout'),
    me:            ()     => api.get('/me'),
};

export const discApi = {
    submit:        (answers) => api.post('/disc/submit', { answers }),
    getResult:     ()        => api.get('/disc/result'),
    getHistory:    ()        => api.get('/disc/history'),
    chatbot:       (data)    => api.post('/disc/chatbot', data),
    compatibility: (data)    => api.post('/disc/compatibility', data),
};

export const adminApi = {
    getStats:               ()         => api.get('/admin/stats'),
    getParticipants:        (params)   => api.get('/admin/participants', { params }),
    getParticipantResult:   (userId, params) => api.get(`/admin/participants/${userId}/result`, { params }),
};

export const auth = {
    saveLogin(token, user) {
        localStorage.setItem('auth_token', token);
        localStorage.setItem('auth_user', JSON.stringify(user));
    },

    logout() {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
        sessionStorage.removeItem('auth_token'); // clean up old session logic if any
        sessionStorage.removeItem('auth_user');
    },

    getToken() {
        return localStorage.getItem('auth_token');
    },

    getUser() {
        const user = localStorage.getItem('auth_user');
        return user ? JSON.parse(user) : null;
    },

    updateUser(updatedFields) {
        const current = this.getUser() || {};
        const updated = { ...current, ...updatedFields };
        localStorage.setItem('auth_user', JSON.stringify(updated));
        // Dispatch custom storage event for live UI reactivity across components
        window.dispatchEvent(new Event('auth_user_updated'));
        return updated;
    },

    saveUser(updatedFields) {
        return this.updateUser(updatedFields);
    },

    isAuthenticated() {
        return !!this.getToken();
    },

    isAdmin() {
        return this.getUser()?.role === 'admin';
    },

    isPeserta() {
        return this.getUser()?.role === 'peserta';
    },
};

export default api;
