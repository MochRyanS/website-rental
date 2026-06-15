import { Vehicle, Testimonial } from '../types';

export const vehicles: Vehicle[] = [
    {
        id: 'v1',
        name: 'Toyota Avanza',
        type: 'car',
        category: 'MPV',
        pricePerDay: 350000,
        pricePerHour: 50000,
        image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
            'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80'
        ],
        status: 'available',
        capacity: 7,
        transmission: 'Manual/Matic',
        fuelType: 'Bensin',
        features: ['AC Dingin', 'Audio', 'GPS', 'Kursi Jok Kulit'],
        year: 2022,
        plateNumber: 'B 1234 XYZ'
    },
    {
        id: 'v2',
        name: 'Honda Brio',
        type: 'car',
        category: 'City Car',
        pricePerDay: 250000,
        pricePerHour: 35000,
        image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80'
        ],
        status: 'available',
        capacity: 5,
        transmission: 'Matic',
        fuelType: 'Bensin',
        features: ['AC', 'Bluetooth Audio', 'Rear Camera'],
        year: 2023,
        plateNumber: 'B 5678 ABC'
    },
    {
        id: 'v3',
        name: 'Toyota Innova',
        type: 'car',
        category: 'MPV Premium',
        pricePerDay: 500000,
        pricePerHour: 75000,
        image: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=800&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=800&q=80'
        ],
        status: 'booked',
        capacity: 7,
        transmission: 'Matic',
        fuelType: 'Diesel',
        features: ['AC Double Blower', 'Captain Seat', 'Entertainment System'],
        year: 2023,
        plateNumber: 'B 9012 DEF'
    },
    {
        id: 'v4',
        name: 'Yamaha NMAX',
        type: 'motorcycle',
        category: 'Skutik Premium',
        pricePerDay: 120000,
        pricePerHour: 20000,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'
        ],
        status: 'available',
        capacity: 2,
        transmission: 'CVT',
        fuelType: 'Bensin',
        features: ['ABS', 'VVA', 'Digital Panel', 'LED Lamp'],
        year: 2023,
        plateNumber: 'B 3456 GHI'
    },
    {
        id: 'v5',
        name: 'Honda PCX',
        type: 'motorcycle',
        category: 'Skutik Premium',
        pricePerDay: 130000,
        pricePerHour: 22000,
        image: 'https://images.unsplash.com/photo-1571188654248-7a89213915f7?w=800&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1571188654248-7a89213915f7?w=800&q=80'
        ],
        status: 'available',
        capacity: 2,
        transmission: 'CVT',
        fuelType: 'Bensin',
        features: ['CBS', 'Smart Key', 'Large Trunk'],
        year: 2024,
        plateNumber: 'B 7890 JKL'
    },
    {
        id: 'v6',
        name: 'Toyota Alphard',
        type: 'car',
        category: 'Premium MPV',
        pricePerDay: 1500000,
        pricePerHour: 200000,
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80'
        ],
        status: 'available',
        capacity: 7,
        transmission: 'Matic',
        fuelType: 'Bensin',
        features: ['Captain Seat', 'Sunroof', 'JBL Audio', 'Mini Fridge'],
        year: 2024,
        plateNumber: 'B 1122 MNO'
    }
];

export const testimonials: Testimonial[] = [
    {
        id: 't1',
        customerName: 'Ahmad Fauzi',
        rating: 5,
        comment: 'Pelayanan sangat memuaskan! Mobil dalam kondisi prima dan bersih. Proses booking cepat dan mudah. Highly recommended!',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
        vehicleName: 'Toyota Avanza',
        date: '2024-01-15'
    },
    {
        id: 't2',
        customerName: 'Siti Rahayu',
        rating: 5,
        comment: 'Sewa motor NMAX untuk keliling kota. Harga terjangkau, motor masih baru. Akan sewa lagi!',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
        vehicleName: 'Yamaha NMAX',
        date: '2024-01-10'
    },
    {
        id: 't3',
        customerName: 'Budi Santoso',
        rating: 4,
        comment: 'Profesional dan responsif. Driver sangat ramah dan menguasai jalur terbaik. Terima kasih!',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
        vehicleName: 'Toyota Innova',
        date: '2024-01-08'
    }
];

export const serviceAreas = [
    'Jakarta Pusat', 'Jakarta Selatan', 'Jakarta Barat', 'Jakarta Timur', 'Jakarta Utara',
    'Tangerang', 'Tangerang Selatan', 'Depok', 'Bekasi', 'Bogor'
];