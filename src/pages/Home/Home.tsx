import React from 'react';
import './Home.css';
import VehicleCard from '../../components/VehicleCard/VehicleCard';
import { Vehicle } from '../../types';
import { vehicles, testimonials } from '../../data/vehicles';

interface HomeProps {
    onNavigate: (page: any) => void;
    onBooking: (vehicle: Vehicle) => void;
    vehicles: Vehicle[];
}

const Home: React.FC<HomeProps> = ({ onNavigate, onBooking, vehicles: carList }) => {

    return (
        <div className="home-page">

            {/* SECTION 1: HERO - Asymmetric Layout */}
            <section className="hero">
                <div className="hero__content container">
                    <div className="hero__text">
                        <div className="hero__tag">
                            <span className="pulse-dot"></span>
                            Premium Rental Service
                        </div>
                        <h1>
                            Find Your <br />
                            <span className="gradient-text">Perfect Ride</span>
                        </h1>
                        <p>
                            Forget the hassle. We provide premium vehicles for your adventure.
                            Simple booking, transparent pricing, zero hidden fees.
                        </p>
                        <div className="hero__buttons">
                            <button className="btn-primary" onClick={() => onNavigate('catalog')}>
                                Explore Fleet
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </button>
                            <button className="btn-ghost" onClick={() => onNavigate('booking')}>
                                Quick Book
                            </button>
                        </div>

                        {/* Social Proof - Small & Clean */}
                        <div className="hero__trust">
                            <div className="hero__avatars">
                                {testimonials.slice(0, 3).map(t => (
                                    <img key={t.id} src={t.image} alt={t.customerName} />
                                ))}
                            </div>
                            <div className="hero__trust-text">
                                <span>Rated 4.9/5</span>
                                <span className="dot"></span>
                                <span>2,500+ Trips</span>
                            </div>
                        </div>
                    </div>

                    <div className="hero__visual">
                        <div className="hero__image-wrapper">
                            <img
                                src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80"
                                alt="Featured Car"
                                className="hero__main-car"
                            />
                        </div>
                        {/* Floating Card - Human Touch */}
                        <div className="floating-card speedometer">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-main)" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 6v6l4 2" />
                            </svg>
                            <div>
                                <span>Instant Pickup</span>
                                <p>Ready in 5 mins</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 2: FEATURED - Horizontal Scroll (Human feel, not grid) */}
            <section className="featured-section">
                <div className="container">
                    <div className="section-header">
                        <div>
                            <h2>Top Vehicles</h2>
                            <p>Handpicked for performance and comfort.</p>
                        </div>
                        <button className="btn-link" onClick={() => onNavigate('catalog')}>
                            View All <span>&rarr;</span>
                        </button>
                    </div>

                    <div className="vehicles-scroll">
                        {carList.slice(0, 4).map((v, i) => (
                            <div key={v.id} className="vehicle-animate" style={{ animationDelay: `${i * 0.1}s` }}>
                                <VehicleCard vehicle={v} onBooking={onBooking} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 3: WHY US - Grid Pattern */}
            <section className="why-section">
                <div className="container">
                    <div className="why-grid">
                        <div className="why-card large">
                            <h3>24/7 Support</h3>
                            <p>We're always online whenever you need help on the road.</p>
                            <div className="why-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72" />
                                </svg>
                            </div>
                        </div>
                        <div className="why-card">
                            <h3>No Hidden Fees</h3>
                            <p>What you see is what you pay.</p>
                        </div>
                        <div className="why-card">
                            <h3>Premium Insurance</h3>
                            <p>Drive with peace of mind.</p>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;