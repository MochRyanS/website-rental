import React, { useState, useEffect } from 'react';
import './Navbar.css';

interface NavbarProps {
    currentPage: string;
    onNavigate: (page: any) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
            <div className="nav__container">
                {/* Kolom 1: Logo */}
                <div className="nav__brand" onClick={() => onNavigate('home')}>
                    <div className="nav__logo-icon">
                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                            <path d="M4 20L10 8H14L20 20H16L14.5 16H9.5L8 20H4Z" fill="currentColor" />
                            <path d="M22 8H26V20H22V8Z" fill="var(--accent-main)" />
                            <circle cx="24" cy="11" r="1.5" fill="var(--bg-primary)" />
                        </svg>
                    </div>
                    <div className="nav__logo-text">
                        <span>DRIVE</span><span className="accent">RENT</span>
                    </div>
                </div>

                {/* Kolom 2: Navigation Links (Center) */}
                <div className="nav__center">
                    <button
                        className={`nav__link ${currentPage === 'home' ? 'active' : ''}`}
                        onClick={() => onNavigate('home')}
                    >
                        Home
                    </button>
                    <button
                        className={`nav__link ${currentPage === 'catalog' ? 'active' : ''}`}
                        onClick={() => onNavigate('catalog')}
                    >
                        Fleet
                    </button>
                    <button
                        className={`nav__link ${currentPage === 'admin' ? 'active' : ''}`}
                        onClick={() => onNavigate('admin')}
                    >
                        Manage
                    </button>
                </div>

                {/* Kolom 3: CTA (Right) */}
                <div className="nav__actions">
                    <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className="nav__contact">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                        </svg>
                    </a>
                    <button className="nav__cta" onClick={() => onNavigate('booking')}>
                        Book Now
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;