import React, { useState, useMemo } from 'react';
import './Booking.css';
import { Vehicle } from '../../types';

interface BookingProps {
    selectedVehicle: Vehicle | null;
    onNavigate: (page: 'home' | 'catalog' | 'booking' | 'admin') => void;
}

interface BookingForm {
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    startDate: string;
    endDate: string;
    packageType: 'self-drive' | 'with-driver';
    notes: string;
}

const Booking: React.FC<BookingProps> = ({ selectedVehicle, onNavigate }) => {
    const [form, setForm] = useState<BookingForm>({
        customerName: '',
        customerPhone: '',
        customerEmail: '',
        startDate: '',
        endDate: '',
        packageType: 'self-drive',
        notes: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const duration = useMemo(() => {
        if (!form.startDate || !form.endDate) return 0;
        const start = new Date(form.startDate);
        const end = new Date(form.endDate);
        const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
        return Math.max(diff, 0);
    }, [form.startDate, form.endDate]);

    const totalPrice = useMemo(() => {
        if (!selectedVehicle || duration <= 0) return 0;
        const basePrice = selectedVehicle.pricePerDay * duration;
        if (form.packageType === 'with-driver') {
            return basePrice + (150000 * duration); // Biaya sopir tambahan
        }
        return basePrice;
    }, [selectedVehicle, duration, form.packageType]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulasi booking
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
        }, 1500);
    };

    const handleWhatsAppBooking = () => {
        if (!selectedVehicle) return;

        const message = `Halo, saya ingin booking kendaraan:
    
*Kendaraan*: ${selectedVehicle.name} (${selectedVehicle.category})
*Tanggal*: ${form.startDate} s/d ${form.endDate}
*Durasi*: ${duration} hari
*Paket*: ${form.packageType === 'self-drive' ? 'Lepas Kunci' : 'Dengan Sopir'}
*Total Estimasi*: Rp ${totalPrice.toLocaleString('id-ID')}

*Data Penyewa:*
Nama: ${form.customerName}
No. HP: ${form.customerPhone}

_Catatan: ${form.notes || '-'}_`;

        const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(price);
    };

    const minDate = new Date().toISOString().split('T')[0];

    // Tampilan Sukses
    if (isSuccess) {
        return (
            <div className="booking booking--success-page">
                <div className="container">
                    <div className="booking__success-card">
                        <div className="booking__success-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                <polyline points="22 4 12 14.01 9 11.01" />
                            </svg>
                        </div>
                        <h2>Booking Berhasil Dibuat!</h2>
                        <p>Terima kasih, {form.customerName}. Silakan lakukan pembayaran DP atau konfirmasi via WhatsApp untuk menyelesaikan reservasi.</p>
                        <div className="booking__success-actions">
                            <button onClick={() => onNavigate('home')} className="booking__btn booking__btn--outline">
                                Kembali ke Beranda
                            </button>
                            <button onClick={handleWhatsAppBooking} className="booking__btn booking__btn--whatsapp">
                                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                                Konfirmasi via WhatsApp
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="booking">
            {/* Hero */}
            <section className="booking__hero">
                <div className="booking__hero-bg">
                    <img src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=1920&q=80" alt="Booking Background" />
                    <div className="booking__hero-overlay"></div>
                </div>
                <div className="container">
                    <h1>Form Reservasi</h1>
                    <p>Lengkapi data di bawah untuk menyewa kendaraan impian Anda</p>
                </div>
            </section>

            {/* Content */}
            <section className="booking__content">
                <div className="container">
                    <div className="booking__grid">
                        {/* Form Section */}
                        <div className="booking__form-wrapper">
                            <h2>Detail Penyewa</h2>

                            {!selectedVehicle && (
                                <div className="booking__alert">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <line x1="12" y1="8" x2="12" y2="12" />
                                        <line x1="12" y1="16" x2="12.01" y2="16" />
                                    </svg>
                                    <div>
                                        <h4>Belum ada kendaraan dipilih</h4>
                                        <p>Silakan pilih kendaraan dari katalog terlebih dahulu.</p>
                                        <button onClick={() => onNavigate('catalog')} className="booking__btn-link">Pilih Kendaraan</button>
                                    </div>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="booking__form">
                                <div className="booking__form-group">
                                    <label>Nama Lengkap *</label>
                                    <input type="text" name="customerName" value={form.customerName} onChange={handleInputChange} placeholder="Nama sesuai KTP" required disabled={!selectedVehicle} />
                                </div>

                                <div className="booking__form-row">
                                    <div className="booking__form-group">
                                        <label>No. WhatsApp *</label>
                                        <input type="tel" name="customerPhone" value={form.customerPhone} onChange={handleInputChange} placeholder="08xxxxxxxxxx" required disabled={!selectedVehicle} />
                                    </div>
                                    <div className="booking__form-group">
                                        <label>Email (Opsional)</label>
                                        <input type="email" name="customerEmail" value={form.customerEmail} onChange={handleInputChange} placeholder="email@contoh.com" disabled={!selectedVehicle} />
                                    </div>
                                </div>

                                <div className="booking__form-row">
                                    <div className="booking__form-group">
                                        <label>Tanggal Mulai Sewa *</label>
                                        <input type="date" name="startDate" value={form.startDate} onChange={handleInputChange} min={minDate} required disabled={!selectedVehicle} />
                                    </div>
                                    <div className="booking__form-group">
                                        <label>Tanggal Selesai Sewa *</label>
                                        <input type="date" name="endDate" value={form.endDate} onChange={handleInputChange} min={form.startDate || minDate} required disabled={!selectedVehicle} />
                                    </div>
                                </div>

                                <div className="booking__form-group">
                                    <label>Pilih Paket Sewa *</label>
                                    <div className="booking__package-options">
                                        <label className={`booking__package-card ${form.packageType === 'self-drive' ? 'active' : ''}`}>
                                            <input type="radio" name="packageType" value="self-drive" checked={form.packageType === 'self-drive'} onChange={handleInputChange} disabled={!selectedVehicle} />
                                            <div className="booking__package-info">
                                                <span className="booking__package-title">Lepas Kunci</span>
                                                <span className="booking__package-desc">Sewa tanpa sopir, bebas berkendara sendiri.</span>
                                            </div>
                                        </label>
                                        <label className={`booking__package-card ${form.packageType === 'with-driver' ? 'active' : ''}`}>
                                            <input type="radio" name="packageType" value="with-driver" checked={form.packageType === 'with-driver'} onChange={handleInputChange} disabled={!selectedVehicle} />
                                            <div className="booking__package-info">
                                                <span className="booking__package-title">Dengan Sopir</span>
                                                <span className="booking__package-desc">Termasuk sopir profesional (+Rp 150.000/hari).</span>
                                            </div>
                                        </label>
                                    </div>
                                </div>

                                <div className="booking__form-group">
                                    <label>Catatan Tambahan</label>
                                    <textarea name="notes" value={form.notes} onChange={handleInputChange} placeholder="Contoh: Jemput di bandara, dll" rows={3} disabled={!selectedVehicle}></textarea>
                                </div>

                                <div className="booking__form-actions">
                                    <button type="submit" className="booking__btn booking__btn--primary" disabled={!selectedVehicle || isSubmitting}>
                                        {isSubmitting ? 'Memproses...' : 'Buat Reservasi'}
                                    </button>
                                    <button type="button" onClick={handleWhatsAppBooking} className="booking__btn booking__btn--whatsapp" disabled={!selectedVehicle || !form.customerPhone}>
                                        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                                        </svg>
                                        Booking via WhatsApp
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Summary Section */}
                        <div className="booking__summary-wrapper">
                            <div className="booking__summary-card">
                                <h3>Ringkasan Pesanan</h3>
                                {selectedVehicle ? (
                                    <>
                                        <div className="booking__summary-vehicle">
                                            <img src={selectedVehicle.image} alt={selectedVehicle.name} />
                                            <div className="booking__summary-vehicle-info">
                                                <h4>{selectedVehicle.name}</h4>
                                                <span>{selectedVehicle.category}</span>
                                            </div>
                                        </div>

                                        <div className="booking__summary-details">
                                            <div className="booking__summary-row">
                                                <span>Harga Sewa</span>
                                                <span>{formatPrice(selectedVehicle.pricePerDay)} /hari</span>
                                            </div>
                                            {duration > 0 && (
                                                <div className="booking__summary-row">
                                                    <span>Durasi</span>
                                                    <span>{duration} hari</span>
                                                </div>
                                            )}
                                            {form.packageType === 'with-driver' && (
                                                <div className="booking__summary-row">
                                                    <span>Biaya Sopir</span>
                                                    <span>Rp 150.000 x {duration || 1} hari</span>
                                                </div>
                                            )}
                                            <div className="booking__summary-divider"></div>
                                            <div className="booking__summary-row booking__summary-total">
                                                <span>Total Estimasi</span>
                                                <span>{formatPrice(totalPrice)}</span>
                                            </div>
                                        </div>

                                        <div className="booking__summary-terms">
                                            <input type="checkbox" id="terms" required />
                                            <label htmlFor="terms">Saya menyetujui <a href="#">Syarat & Ketentuan</a> yang berlaku.</label>
                                        </div>
                                    </>
                                ) : (
                                    <div className="booking__summary-empty">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                        </svg>
                                        <p>Pilih kendaraan untuk melihat ringkasan harga.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Booking;