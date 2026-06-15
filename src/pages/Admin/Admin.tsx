import React, { useState } from 'react';
import './Admin.css';
import { Vehicle } from '../../types';

interface AdminProps {
    vehicles: Vehicle[];
    onUpdateStatus: (id: string, status: 'available' | 'booked') => void;
}

const Admin: React.FC<AdminProps> = ({ vehicles, onUpdateStatus }) => {
    const [activeTab, setActiveTab] = useState<'list' | 'calendar'>('list');

    return (
        <div className="admin">
            <div className="admin__header">
                <div className="container">
                    <h1>Dashboard Admin</h1>
                    <p>Kelola armada dan booking kendaraan Anda</p>
                </div>
            </div>

            <div className="container">
                <div className="admin__stats">
                    <div className="admin__stat-card">
                        <h3>Total Armada</h3>
                        <span className="admin__stat-value">{vehicles.length}</span>
                    </div>
                    <div className="admin__stat-card">
                        <h3>Tersedia</h3>
                        <span className="admin__stat-value admin__stat-value--success">
                            {vehicles.filter(v => v.status === 'available').length}
                        </span>
                    </div>
                    <div className="admin__stat-card">
                        <h3>Disewa</h3>
                        <span className="admin__stat-value admin__stat-value--danger">
                            {vehicles.filter(v => v.status === 'booked').length}
                        </span>
                    </div>
                </div>

                <div className="admin__tabs">
                    <button
                        className={`admin__tab ${activeTab === 'list' ? 'active' : ''}`}
                        onClick={() => setActiveTab('list')}
                    >
                        Daftar Kendaraan
                    </button>
                    <button
                        className={`admin__tab ${activeTab === 'calendar' ? 'active' : ''}`}
                        onClick={() => setActiveTab('calendar')}
                    >
                        Kalender
                    </button>
                </div>

                <div className="admin__content">
                    {activeTab === 'list' && (
                        <div className="admin__table-wrapper">
                            <table className="admin__table">
                                <thead>
                                    <tr>
                                        <th>Kendaraan</th>
                                        <th>Tipe</th>
                                        <th>Harga/Hari</th>
                                        <th>Status</th>
                                        <th>Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {vehicles.map(vehicle => (
                                        <tr key={vehicle.id}>
                                            <td>
                                                <div className="admin__vehicle-cell">
                                                    <img src={vehicle.image} alt={vehicle.name} />
                                                    <div>
                                                        <strong>{vehicle.name}</strong>
                                                        <span>{vehicle.plateNumber}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{vehicle.type === 'car' ? 'Mobil' : 'Motor'}</td>
                                            <td>Rp {vehicle.pricePerDay.toLocaleString('id-ID')}</td>
                                            <td>
                                                <span className={`admin__badge admin__badge--${vehicle.status}`}>
                                                    {vehicle.status === 'available' ? 'Tersedia' : 'Disewa'}
                                                </span>
                                            </td>
                                            <td>
                                                <select
                                                    value={vehicle.status}
                                                    onChange={(e) => onUpdateStatus(vehicle.id, e.target.value as any)}
                                                    className="admin__status-select"
                                                >
                                                    <option value="available">Tersedia</option>
                                                    <option value="booked">Disewa</option>
                                                </select>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'calendar' && (
                        <div className="admin__calendar-placeholder">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" />
                                <path d="M16 2v4M8 2v4M3 10h18" />
                            </svg>
                            <h3>Fitur Kalender Ketersediaan</h3>
                            <p>Fitur ini akan menampilkan jadwal booking setiap kendaraan. (Premium Feature)</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Admin;