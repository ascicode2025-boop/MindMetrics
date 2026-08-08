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

// Handle 401 — auto logout
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            auth.logout();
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
    logout:        ()     => api.post('/logout'),
    me:            ()     => api.get('/me'),
};

export const auth = {
    saveLogin(token, user) {
        // Hapus sisa-sisa state lama untuk mencegah konflik
        this.logout();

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
