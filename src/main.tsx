import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx' // Pastikan path import App benar
import './index.css'        // Pastikan path import CSS benar

// Kode ini mencari elemen <div id="root"> di index.html
ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)