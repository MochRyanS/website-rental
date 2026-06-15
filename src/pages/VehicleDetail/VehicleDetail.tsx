import React, { useState } from 'react';
import './VehicleDetail.css';
import { Vehicle } from '../../types';

interface VehicleDetailProps {
    vehicle: Vehicle;
    onBooking: (vehicle: Vehicle) => void;
    onBack: () => void;
}

const VehicleDetail: React.FC<VehicleDetailProps> = ({ vehicle, onBooking, onBack }) => {
    const [activeImage, setActiveImage] = useState(vehicle.image);
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);
    };

    return (
        <div className="detail">
            <div className="container">
                <button onClick={onBack} className="detail__back-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                    Kembali ke Katalog
                </button>

                <div className="detail__grid">
                    {/* Gallery */}
                    <div className="detail__gallery">
                        <div className="detail__main-image">
                            <img src={activeImage} alt={vehicle.name} />
                            <span className={`detail__status detail__status--${vehicle.status}`}>
                                {vehicle.status === 'available' ? 'Tersedia' : 'Disewa'}
                            </span>
                        </div>
                        <div className="detail__thumbnails">
                            {vehicle.gallery.map((img, idx) => (
                                <div
                                    key={idx}
                                    className={`detail__thumb ${activeImage === img ? 'active' : ''}`}
                                    onClick={() => setActiveImage(img)}
                                >
                                    <img src={img} alt={`${vehicle.name} ${idx + 1}`} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Info */}
                    <div className="detail__info">
                        <span className="detail__badge">{vehicle.type === 'car' ? 'Mobil' : 'Motor'}</span>
                        <h1 className="detail__title">{vehicle.name}</h1>
                        <p className="detail__category">{vehicle.category} - {vehicle.year}</p>

                        <div className="detail__specs-grid">
                            <div className="detail__spec-item">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                                </svg>
                                <div>
                                    <span>Kapasitas</span>
                                    <strong>{vehicle.capacity} Orang</strong>
                                </div>
                            </div>
                            <div className="detail__spec-item">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="3" y="11" width="18" height="11" rx="2" />
                                    <path d="M7 11V7a5 5 0 0110 0v4" />
                                </svg>
                                <div>
                                    <span>Transmisi</span>
                                    <strong>{vehicle.transmission}</strong>
                                </div>
                            </div>
                            <div className="detail__spec-item">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                                    <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
                                </svg>
                                <div>
                                    <span>Plat Nomor</span>
                                    <strong>{vehicle.plateNumber}</strong>
                                </div>
                            </div>
                        </div>

                        <div className="detail__features">
                            <h3>Fitur Utama</h3>
                            <div className="detail__features-list">
                                {vehicle.features.map((feature, idx) => (
                                    <span key={idx} className="detail__feature-tag">{feature}</span>
                                ))}
                            </div>
                        </div>

                        <div className="detail__pricing-box">
                            <div className="detail__price-main">
                                <span className="detail__price-value">{formatPrice(vehicle.pricePerDay)}</span>
                                <span className="detail__price-unit">/hari</span>
                            </div>
                            <p className="detail__price-alt">Atau {formatPrice(vehicle.pricePerHour)} per jam</p>

                            <button
                                className="detail__cta-btn"
                                onClick={() => onBooking(vehicle)}
                                disabled={vehicle.status === 'booked'}
                            >
                                {vehicle.status === 'available' ? 'Booking Sekarang' : 'Tidak Tersedia'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VehicleDetail;