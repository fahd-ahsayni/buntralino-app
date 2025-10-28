import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import "./index.css"

// Hide splash screen after app loads
const hideSplashScreen = () => {
    const splash = document.getElementById('splash-screen');
    if (splash) {
        splash.classList.add('hidden');
        // Remove from DOM after transition
        setTimeout(() => {
            splash.remove();
        }, 500);
    }
};

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);

// Hide splash screen after a minimum display time
setTimeout(hideSplashScreen, 1000);
