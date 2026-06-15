import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="footer__container">
                <div className="footer__grid">
                    {/* Brand */}
                    <div className="footer__brand">
                        <div className="footer__logo">
                            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="40" height="40" rx="8" fill="url(#footerLogoGradient)" />
                                <path d="M8 26L14 14H18L24 26H20L18.5 22H13.5L12 26H8ZM14.5 19L17.5 19L16 15.5L14.5 19Z" fill="white" />
                                <path d="M26 14H30V22C30 24 28.5 26 26 26H24V23H25.5C26 23 26 22.5 26 22V14Z" fill="white" />
                                <circle cx="28" cy="16" r="2" fill="#f59e0b" />
                                <defs>
                                    <linearGradient id="footerLogoGradient" x1="0" y1="0" x2="40" y2="40">
                                        <stop stopColor="#10b981" />
                                        <stop offset="1" stopColor="#059669" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <span>DriveRent</span>
                        </div>
                        <p className="footer__description">
                            Layanan rental kendaraan terpercaya dengan armada berkualitas dan harga bersaing untuk semua kebutuhan perjalanan Anda.
                        </p>
                        <div className="footer__social">
                            <a href="#" aria-label="Facebook">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                                </svg>
                            </a>
                            <a href="#" aria-label="Instagram">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="2" y="2" width="20" height="20" rx="5" />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                                </svg>
                            </a>
                            <a href="#" aria-label="Twitter">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer__links">
                        <h4>Navigasi</h4>
                        <ul>
                            <li><a href="#">Beranda</a></li>
                            <li><a href="#">Katalog Mobil</a></li>
                            <li><a href="#">Katalog Motor</a></li>
                            <li><a href="#">Booking</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="footer__links">
                        <h4>Layanan</h4>
                        <ul>
                            <li><a href="#">Sewa Lepas Kunci</a></li>
                            <li><a href="#">Sewa dengan Sopir</a></li>
                            <li><a href="#">Paket Wisata</a></li>
                            <li><a href="#">Antar Jemput</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer__contact">
                        <h4>Kontak</h4>
                        <div className="footer__contact-item">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                            <span>Jl. Raya Utama No. 123, Jakarta Selatan</span>
                        </div>
                        <div className="footer__contact-item">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                            </svg>
                            <span>0812-3456-7890</span>
                        </div>
                        <div className="footer__contact-item">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                <path d="M22 6l-10 7L2 6" />
                            </svg>
                            <span>info@driverent.com</span>
                        </div>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p>&copy; 2024 DriveRent. All rights reserved.</p>
                    <div className="footer__bottom-links">
                        <a href="#">Syarat & Ketentuan</a>
                        <a href="#">Kebijakan Privasi</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;