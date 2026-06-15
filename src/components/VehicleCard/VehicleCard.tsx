import React from 'react';
import './VehicleCard.css';
import { Vehicle } from '../../types';

interface VehicleCardProps {
    vehicle: Vehicle;
    onBooking: (vehicle: Vehicle) => void;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, onBooking }) => {
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(price);
    };

    const handleWhatsAppBooking = () => {
        const message = `Halo, saya ingin menyewa ${vehicle.name} (${vehicle.category}). Apakah tersedia?`;
        const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <div className="vehicle-card">
            <div className="vehicle-card__image-wrapper">
                <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="vehicle-card__image"
                    loading="lazy"
                />
                <div className="vehicle-card__overlay">
                    <span className={`vehicle-card__status vehicle-card__status--${vehicle.status}`}>
                        {vehicle.status === 'available' ? 'Tersedia' : 'Disewa'}
                    </span>
                </div>
                <div className="vehicle-card__type-badge">
                    {vehicle.type === 'car' ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 17h14v-6H5v6zm0-6l2-6h10l2 6M7 17v2m10-2v2" />
                        </svg>
                    ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="5" cy="18" r="3" />
                            <circle cx="19" cy="18" r="3" />
                            <path d="M12 17V5l7 12H5l7-12" />
                        </svg>
                    )}
                    <span>{vehicle.type === 'car' ? 'Mobil' : 'Motor'}</span>
                </div>
            </div>

            <div className="vehicle-card__content">
                <div className="vehicle-card__header">
                    <h3 className="vehicle-card__name">{vehicle.name}</h3>
                    <span className="vehicle-card__category">{vehicle.category}</span>
                </div>

                <div className="vehicle-card__specs">
                    <div className="vehicle-card__spec">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                        </svg>
                        <span>{vehicle.capacity} Orang</span>
                    </div>
                    <div className="vehicle-card__spec">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="11" width="18" height="11" rx="2" />
                            <path d="M7 11V7a5 5 0 0110 0v4" />
                        </svg>
                        <span>{vehicle.transmission}</span>
                    </div>
                    <div className="vehicle-card__spec">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" />
                        </svg>
                        <span>{vehicle.year}</span>
                    </div>
                </div>

                <div className="vehicle-card__features">
                    {vehicle.features.slice(0, 3).map((feature, index) => (
                        <span key={index} className="vehicle-card__feature">{feature}</span>
                    ))}
                    {vehicle.features.length > 3 && (
                        <span className="vehicle-card__feature-more">+{vehicle.features.length - 3}</span>
                    )}
                </div>

                <div className="vehicle-card__pricing">
                    <div className="vehicle-card__price">
                        <span className="vehicle-card__price-value">{formatPrice(vehicle.pricePerDay)}</span>
                        <span className="vehicle-card__price-unit">/hari</span>
                    </div>
                    <div className="vehicle-card__price-hour">
                        atau {formatPrice(vehicle.pricePerHour)}/jam
                    </div>
                </div>

                <div className="vehicle-card__actions">
                    <button
                        className="vehicle-card__btn vehicle-card__btn--primary"
                        onClick={() => onBooking(vehicle)}
                        disabled={vehicle.status === 'booked'}
                    >
                        {vehicle.status === 'available' ? 'Booking Sekarang' : 'Tidak Tersedia'}
                    </button>
                    <button
                        className="vehicle-card__btn vehicle-card__btn--whatsapp"
                        onClick={handleWhatsAppBooking}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VehicleCard;