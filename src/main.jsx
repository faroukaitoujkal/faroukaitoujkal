import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const fontsStylesheet = document.getElementById('google-fonts-stylesheet');
if (fontsStylesheet) {
    fontsStylesheet.media = 'all';
}

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
