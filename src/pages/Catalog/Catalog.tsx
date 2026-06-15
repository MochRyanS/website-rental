import React, { useState, useMemo } from 'react';
import './Catalog.css';
import VehicleCard from '../../components/VehicleCard/VehicleCard';
import { Vehicle, FilterOptions } from '../../types';

interface CatalogProps {
    onBooking: (vehicle: Vehicle) => void;
    vehicles: Vehicle[];
}

const Catalog: React.FC<CatalogProps> = ({ onBooking, vehicles }) => {
    const [filters, setFilters] = useState<FilterOptions>({
        type: 'all',
        priceRange: 'all',
        capacity: 'all',
        status: 'all'
    });
    const [searchTerm, setSearchTerm] = useState('');

    const filteredVehicles = useMemo(() => {
        return vehicles.filter(vehicle => {
            // Type filter
            if (filters.type !== 'all' && vehicle.type !== filters.type) return false;

            // Price filter
            if (filters.priceRange !== 'all') {
                if (filters.priceRange === 'low' && vehicle.pricePerDay > 200000) return false;
                if (filters.priceRange === 'medium' && (vehicle.pricePerDay <= 200000 || vehicle.pricePerDay > 500000)) return false;
                if (filters.priceRange === 'high' && vehicle.pricePerDay <= 500000) return false;
            }

            // Capacity filter
            if (filters.capacity !== 'all') {
                const cap = Number.parseInt(filters.capacity);
                if (filters.capacity === '5+' && vehicle.capacity < 5) return false;
                if (filters.capacity === '7+' && vehicle.capacity < 7) return false;
                if (!Number.isNaN(cap) && cap > 0 && cap < 5 && vehicle.capacity !== cap) return false;
            }

            // Status filter
            if (filters.status !== 'all' && vehicle.status !== filters.status) return false;

            // Search
            if (searchTerm && !vehicle.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;

            return true;
        });
    }, [vehicles, filters, searchTerm]);

    const handleFilterChange = (key: keyof FilterOptions, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="catalog">
            {/* Hero Section */}
            <section className="catalog__hero">
                <div className="catalog__hero-bg">
                    <img
                        src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80"
                        alt="Catalog Background"
                    />
                    <div className="catalog__hero-overlay"></div>
                </div>
                <div className="container">
                    <h1>Katalog Kendaraan</h1>
                    <p>Temukan kendaraan impian Anda dari berbagai pilihan mobil dan motor berkualitas</p>
                </div>
            </section>

            {/* Filter & Content */}
            <section className="catalog__content">
                <div className="container">
                    {/* Search & Filter Bar */}
                    <div className="catalog__filter-bar">
                        <div className="catalog__search">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <path d="M21 21l-4.35-4.35" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Cari kendaraan..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="catalog__filters">
                            <div className="catalog__filter">
                                <label>Jenis</label>
                                <select
                                    value={filters.type}
                                    onChange={(e) => handleFilterChange('type', e.target.value)}
                                >
                                    <option value="all">Semua</option>
                                    <option value="car">Mobil</option>
                                    <option value="motorcycle">Motor</option>
                                </select>
                            </div>

                            <div className="catalog__filter">
                                <label>Harga</label>
                                <select
                                    value={filters.priceRange}
                                    onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                                >
                                    <option value="all">Semua Harga</option>
                                    <option value="low">Di bawah 200rb</option>
                                    <option value="medium">200rb - 500rb</option>
                                    <option value="high">Di atas 500rb</option>
                                </select>
                            </div>

                            <div className="catalog__filter">
                                <label>Kapasitas</label>
                                <select
                                    value={filters.capacity}
                                    onChange={(e) => handleFilterChange('capacity', e.target.value)}
                                >
                                    <option value="all">Semua</option>
                                    <option value="2">2 Orang</option>
                                    <option value="5+">5+ Orang</option>
                                    <option value="7+">7+ Orang</option>
                                </select>
                            </div>

                            <div className="catalog__filter">
                                <label>Status</label>
                                <select
                                    value={filters.status}
                                    onChange={(e) => handleFilterChange('status', e.target.value)}
                                >
                                    <option value="all">Semua Status</option>
                                    <option value="available">Tersedia</option>
                                    <option value="booked">Disewa</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Results Info */}
                    <div className="catalog__results-info">
                        <span>Menampilkan {filteredVehicles.length} dari {vehicles.length} kendaraan</span>
                    </div>

                    {/* Vehicle Grid */}
                    {filteredVehicles.length > 0 ? (
                        <div className="catalog__grid">
                            {filteredVehicles.map((vehicle, index) => (
                                <div
                                    key={vehicle.id}
                                    className="catalog__item"
                                    style={{ animationDelay: `${index * 0.05}s` }}
                                >
                                    <VehicleCard vehicle={vehicle} onBooking={onBooking} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="catalog__empty">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <circle cx="11" cy="11" r="8" />
                                <path d="M21 21l-4.35-4.35" />
                                <path d="M8 11h6" />
                            </svg>
                            <h3>Tidak ada kendaraan ditemukan</h3>
                            <p>Coba ubah filter atau kata kunci pencarian Anda</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Catalog;