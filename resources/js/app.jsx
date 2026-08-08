import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

import LandingPage from './Pages/LandingPage';
import Login from './Pages/Login';
import Register from './Pages/Register';

function App() {
    const [currentPath, setCurrentPath] = useState(window.location.pathname);

    useEffect(() => {
        const handlePopState = () => {
            setCurrentPath(window.location.pathname);
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    if (currentPath === '/login') {
        return <Login />;
    }
    if (currentPath === '/register') {
        return <Register />;
    }
    return <LandingPage />;
}

createRoot(document.getElementById('app')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
