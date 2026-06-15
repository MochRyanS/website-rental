export interface Vehicle {
    id: string;
    name: string;
    type: 'car' | 'motorcycle';
    category: string;
    pricePerDay: number;
    pricePerHour: number;
    image: string;
    gallery: string[];
    status: 'available' | 'booked';
    capacity: number;
    transmission: string;
    fuelType: string;
    features: string[];
    year: number;
    plateNumber: string;
}

export interface Booking {
    id: string;
    vehicleId: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    startDate: string;
    endDate: string;
    duration: number;
    packageType: 'self-drive' | 'with-driver';
    totalPrice: number;
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
    createdAt: string;
}

export interface Testimonial {
    id: string;
    customerName: string;
    rating: number;
    comment: string;
    image: string;
    vehicleName: string;
    date: string;
}

export interface FilterOptions {
    type: 'all' | 'car' | 'motorcycle';
    priceRange: 'all' | 'low' | 'medium' | 'high';
    capacity: 'all' | '2' | '4' | '5+' | '7+';
    status: 'all' | 'available' | 'booked';
}