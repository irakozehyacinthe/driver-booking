// ─── Types ───────────────────────────────────────────────────────────────────

export type UserRole = 'customer' | 'driver' | 'admin';
export type DriverStatus = 'pending' | 'approved' | 'rejected' | 'suspended';
export type BookingStatus = 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
export type PaymentMethod = 'cash' | 'mobile_money' | 'card';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';
export type VehicleType = 'economy' | 'comfort' | 'premium' | 'suv';

export interface User {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  role: UserRole;
  profile_image: string;
  created_at: string;
  status: 'active' | 'suspended';
}

export interface Driver {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  phone: string;
  profile_image: string;
  license_number: string;
  national_id: string;
  vehicle_name: string;
  vehicle_type: VehicleType;
  vehicle_plate: string;
  vehicle_model: string;
  vehicle_color: string;
  status: DriverStatus;
  is_online: boolean;
  rating: number;
  total_rides: number;
  total_earnings: number;
  created_at: string;
  lat: number;
  lng: number;
}

export interface Booking {
  id: string;
  customer_id: string;
  customer_name: string;
  customer_phone: string;
  driver_id: string | null;
  driver_name: string | null;
  pickup_location: string;
  pickup_lat: number;
  pickup_lng: number;
  destination: string;
  dest_lat: number;
  dest_lng: number;
  vehicle_type: VehicleType;
  booking_date: string;
  ride_start_time: string | null;
  ride_end_time: string | null;
  status: BookingStatus;
  price: number;
  distance_km: number;
  duration_min: number;
  payment_method: PaymentMethod;
  created_at: string;
}

export interface Payment {
  id: string;
  booking_id: string;
  customer_name: string;
  driver_name: string;
  amount: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  created_at: string;
}

export interface Review {
  id: string;
  booking_id: string;
  customer_id: string;
  customer_name: string;
  driver_id: string;
  driver_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  status: 'read' | 'unread';
  type: 'booking' | 'payment' | 'system' | 'driver';
  created_at: string;
}

export interface EarningEntry {
  date: string;
  amount: number;
  rides: number;
}

// ─── Mock Accounts ────────────────────────────────────────────────────────────

export const MOCK_ACCOUNTS = [
  { email: 'customer@emagine.com', password: 'demo123', role: 'customer' as UserRole },
  { email: 'driver@emagine.com', password: 'demo123', role: 'driver' as UserRole },
  { email: 'admin@emagine.com', password: 'demo123', role: 'admin' as UserRole },
];

// ─── Mock Users ───────────────────────────────────────────────────────────────

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    full_name: 'Amara Diallo',
    email: 'customer@emagine.com',
    phone: '+233 24 567 8901',
    role: 'customer',
    profile_image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop',
    created_at: '2024-01-15',
    status: 'active',
  },
  {
    id: 'u2',
    full_name: 'Kofi Mensah',
    email: 'kofi@example.com',
    phone: '+233 20 123 4567',
    role: 'customer',
    profile_image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
    created_at: '2024-02-10',
    status: 'active',
  },
  {
    id: 'u3',
    full_name: 'Esi Ofori',
    email: 'esi@example.com',
    phone: '+233 55 987 6543',
    role: 'customer',
    profile_image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    created_at: '2024-03-05',
    status: 'active',
  },
  {
    id: 'u4',
    full_name: 'Kwame Asante',
    email: 'kwame@example.com',
    phone: '+233 27 456 7890',
    role: 'customer',
    profile_image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    created_at: '2024-03-20',
    status: 'active',
  },
  {
    id: 'u5',
    full_name: 'Abena Boateng',
    email: 'abena@example.com',
    phone: '+233 26 321 0987',
    role: 'customer',
    profile_image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop',
    created_at: '2024-04-01',
    status: 'suspended',
  },
];

// ─── Mock Drivers ─────────────────────────────────────────────────────────────

export const MOCK_DRIVERS: Driver[] = [
  {
    id: 'd1',
    user_id: 'du1',
    full_name: 'Emmanuel Tetteh',
    email: 'driver@emagine.com',
    phone: '+233 24 111 2222',
    profile_image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    license_number: 'DL-GH-2021-00456',
    national_id: 'GHA-000123456-7',
    vehicle_name: 'Toyota Corolla',
    vehicle_type: 'comfort',
    vehicle_plate: 'GR-1234-22',
    vehicle_model: 'Toyota Corolla 2020',
    vehicle_color: 'Silver',
    status: 'approved',
    is_online: true,
    rating: 4.8,
    total_rides: 342,
    total_earnings: 12850.00,
    created_at: '2023-11-10',
    lat: 5.6037,
    lng: -0.1870,
  },
  {
    id: 'd2',
    user_id: 'du2',
    full_name: 'Isaac Owusu',
    email: 'isaac@example.com',
    phone: '+233 20 333 4444',
    profile_image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    license_number: 'DL-GH-2020-00789',
    national_id: 'GHA-000789012-3',
    vehicle_name: 'Honda Accord',
    vehicle_type: 'premium',
    vehicle_plate: 'AS-5678-21',
    vehicle_model: 'Honda Accord 2019',
    vehicle_color: 'Black',
    status: 'approved',
    is_online: true,
    rating: 4.9,
    total_rides: 518,
    total_earnings: 22400.00,
    created_at: '2023-09-05',
    lat: 5.6150,
    lng: -0.2050,
  },
  {
    id: 'd3',
    user_id: 'du3',
    full_name: 'Patricia Agyemang',
    email: 'patricia@example.com',
    phone: '+233 55 555 6666',
    profile_image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    license_number: 'DL-GH-2022-00321',
    national_id: 'GHA-000321654-9',
    vehicle_name: 'Hyundai Tucson',
    vehicle_type: 'suv',
    vehicle_plate: 'WA-9012-23',
    vehicle_model: 'Hyundai Tucson 2021',
    vehicle_color: 'White',
    status: 'pending',
    is_online: false,
    rating: 0,
    total_rides: 0,
    total_earnings: 0,
    created_at: '2024-05-10',
    lat: 5.5900,
    lng: -0.1960,
  },
  {
    id: 'd4',
    user_id: 'du4',
    full_name: 'Daniel Nkrumah',
    email: 'daniel@example.com',
    phone: '+233 27 777 8888',
    profile_image: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop',
    license_number: 'DL-GH-2019-00654',
    national_id: 'GHA-000654987-1',
    vehicle_name: 'Kia Picanto',
    vehicle_type: 'economy',
    vehicle_plate: 'GA-3456-20',
    vehicle_model: 'Kia Picanto 2018',
    vehicle_color: 'Blue',
    status: 'suspended',
    is_online: false,
    rating: 3.2,
    total_rides: 89,
    total_earnings: 2100.00,
    created_at: '2023-12-01',
    lat: 5.6200,
    lng: -0.1750,
  },
  {
    id: 'd5',
    user_id: 'du5',
    full_name: 'Grace Amponsah',
    email: 'grace@example.com',
    phone: '+233 26 999 0000',
    profile_image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    license_number: 'DL-GH-2023-00987',
    national_id: 'GHA-000987321-5',
    vehicle_name: 'Mercedes C-Class',
    vehicle_type: 'premium',
    vehicle_plate: 'GN-7890-22',
    vehicle_model: 'Mercedes C200 2022',
    vehicle_color: 'Charcoal',
    status: 'approved',
    is_online: false,
    rating: 4.7,
    total_rides: 156,
    total_earnings: 9800.00,
    created_at: '2024-01-20',
    lat: 5.6080,
    lng: -0.2100,
  },
];

// ─── Mock Bookings ────────────────────────────────────────────────────────────

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    customer_id: 'u1',
    customer_name: 'Amara Diallo',
    customer_phone: '+233 24 567 8901',
    driver_id: 'd1',
    driver_name: 'Emmanuel Tetteh',
    pickup_location: 'Kotoka International Airport, Accra',
    pickup_lat: 5.6052,
    pickup_lng: -0.1718,
    destination: 'Cantonments, Accra',
    dest_lat: 5.5759,
    dest_lng: -0.1769,
    vehicle_type: 'comfort',
    booking_date: '2024-06-08',
    ride_start_time: '2024-06-08T10:15:00',
    ride_end_time: '2024-06-08T10:42:00',
    status: 'completed',
    price: 35.00,
    distance_km: 8.2,
    duration_min: 27,
    payment_method: 'mobile_money',
    created_at: '2024-06-08T10:00:00',
  },
  {
    id: 'b2',
    customer_id: 'u1',
    customer_name: 'Amara Diallo',
    customer_phone: '+233 24 567 8901',
    driver_id: 'd2',
    driver_name: 'Isaac Owusu',
    pickup_location: 'Accra Mall, Spintex Road',
    pickup_lat: 5.6200,
    pickup_lng: -0.1600,
    destination: 'University of Ghana, Legon',
    dest_lat: 5.6502,
    dest_lng: -0.1865,
    vehicle_type: 'premium',
    booking_date: '2024-06-07',
    ride_start_time: '2024-06-07T14:30:00',
    ride_end_time: '2024-06-07T14:55:00',
    status: 'completed',
    price: 48.00,
    distance_km: 11.3,
    duration_min: 25,
    payment_method: 'card',
    created_at: '2024-06-07T14:15:00',
  },
  {
    id: 'b3',
    customer_id: 'u1',
    customer_name: 'Amara Diallo',
    customer_phone: '+233 24 567 8901',
    driver_id: 'd1',
    driver_name: 'Emmanuel Tetteh',
    pickup_location: 'Tema Station, Accra',
    pickup_lat: 5.5512,
    pickup_lng: -0.2030,
    destination: 'Osu, Oxford Street, Accra',
    dest_lat: 5.5539,
    dest_lng: -0.1768,
    vehicle_type: 'economy',
    booking_date: '2024-06-05',
    ride_start_time: '2024-06-05T08:00:00',
    ride_end_time: '2024-06-05T08:22:00',
    status: 'completed',
    price: 22.50,
    distance_km: 5.8,
    duration_min: 22,
    payment_method: 'cash',
    created_at: '2024-06-05T07:50:00',
  },
  {
    id: 'b4',
    customer_id: 'u1',
    customer_name: 'Amara Diallo',
    customer_phone: '+233 24 567 8901',
    driver_id: null,
    driver_name: null,
    pickup_location: 'East Legon, Accra',
    pickup_lat: 5.6397,
    pickup_lng: -0.1543,
    destination: 'Achimota Mall, Accra',
    dest_lat: 5.6329,
    dest_lng: -0.2256,
    vehicle_type: 'comfort',
    booking_date: '2024-06-08',
    ride_start_time: null,
    ride_end_time: null,
    status: 'pending',
    price: 31.00,
    distance_km: 9.1,
    duration_min: 30,
    payment_method: 'mobile_money',
    created_at: '2024-06-08T16:00:00',
  },
  {
    id: 'b5',
    customer_id: 'u2',
    customer_name: 'Kofi Mensah',
    customer_phone: '+233 20 123 4567',
    driver_id: 'd2',
    driver_name: 'Isaac Owusu',
    pickup_location: 'Madina Market, Accra',
    pickup_lat: 5.6800,
    pickup_lng: -0.1650,
    destination: 'Labadi Beach Hotel, Accra',
    dest_lat: 5.5564,
    dest_lng: -0.1416,
    vehicle_type: 'comfort',
    booking_date: '2024-06-06',
    ride_start_time: '2024-06-06T11:00:00',
    ride_end_time: '2024-06-06T11:40:00',
    status: 'completed',
    price: 52.00,
    distance_km: 15.4,
    duration_min: 40,
    payment_method: 'card',
    created_at: '2024-06-06T10:45:00',
  },
  {
    id: 'b6',
    customer_id: 'u3',
    customer_name: 'Esi Ofori',
    customer_phone: '+233 55 987 6543',
    driver_id: 'd1',
    driver_name: 'Emmanuel Tetteh',
    pickup_location: 'Atomic Junction, Accra',
    pickup_lat: 5.6600,
    pickup_lng: -0.2050,
    destination: 'Makola Market, Accra',
    dest_lat: 5.5488,
    dest_lng: -0.2083,
    vehicle_type: 'economy',
    booking_date: '2024-06-08',
    ride_start_time: '2024-06-08T09:00:00',
    ride_end_time: null,
    status: 'in_progress',
    price: 28.00,
    distance_km: 12.0,
    duration_min: 35,
    payment_method: 'cash',
    created_at: '2024-06-08T08:50:00',
  },
];

// ─── Mock Payments ────────────────────────────────────────────────────────────

export const MOCK_PAYMENTS: Payment[] = [
  { id: 'p1', booking_id: 'b1', customer_name: 'Amara Diallo', driver_name: 'Emmanuel Tetteh', amount: 35.00, payment_method: 'mobile_money', payment_status: 'paid', created_at: '2024-06-08T10:42:00' },
  { id: 'p2', booking_id: 'b2', customer_name: 'Amara Diallo', driver_name: 'Isaac Owusu', amount: 48.00, payment_method: 'card', payment_status: 'paid', created_at: '2024-06-07T14:55:00' },
  { id: 'p3', booking_id: 'b3', customer_name: 'Amara Diallo', driver_name: 'Emmanuel Tetteh', amount: 22.50, payment_method: 'cash', payment_status: 'paid', created_at: '2024-06-05T08:22:00' },
  { id: 'p4', booking_id: 'b5', customer_name: 'Kofi Mensah', driver_name: 'Isaac Owusu', amount: 52.00, payment_method: 'card', payment_status: 'paid', created_at: '2024-06-06T11:40:00' },
  { id: 'p5', booking_id: 'b6', customer_name: 'Esi Ofori', driver_name: 'Emmanuel Tetteh', amount: 28.00, payment_method: 'cash', payment_status: 'pending', created_at: '2024-06-08T09:00:00' },
];

// ─── Mock Reviews ─────────────────────────────────────────────────────────────

export const MOCK_REVIEWS: Review[] = [
  { id: 'r1', booking_id: 'b1', customer_id: 'u1', customer_name: 'Amara Diallo', driver_id: 'd1', driver_name: 'Emmanuel Tetteh', rating: 5, comment: 'Very professional and punctual. Clean car, smooth ride. Highly recommended!', created_at: '2024-06-08T11:00:00' },
  { id: 'r2', booking_id: 'b2', customer_id: 'u1', customer_name: 'Amara Diallo', driver_id: 'd2', driver_name: 'Isaac Owusu', rating: 5, comment: 'Excellent service! Isaac was very courteous and the car was spotless.', created_at: '2024-06-07T15:10:00' },
  { id: 'r3', booking_id: 'b3', customer_id: 'u1', customer_name: 'Amara Diallo', driver_id: 'd1', driver_name: 'Emmanuel Tetteh', rating: 4, comment: 'Good ride overall, slight detour but made up for it with friendly conversation.', created_at: '2024-06-05T08:40:00' },
  { id: 'r4', booking_id: 'b5', customer_id: 'u2', customer_name: 'Kofi Mensah', driver_id: 'd2', driver_name: 'Isaac Owusu', rating: 5, comment: 'Perfect trip! On time and very professional.', created_at: '2024-06-06T12:00:00' },
];

// ─── Mock Notifications ───────────────────────────────────────────────────────

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', user_id: 'u1', title: 'Ride Completed', message: 'Your ride to Cantonments has been completed. Total: GHS 35.00', status: 'read', type: 'booking', created_at: '2024-06-08T10:42:00' },
  { id: 'n2', user_id: 'u1', title: 'Driver Assigned', message: 'Emmanuel Tetteh has accepted your ride request. He will arrive in ~5 minutes.', status: 'read', type: 'driver', created_at: '2024-06-08T10:02:00' },
  { id: 'n3', user_id: 'u1', title: 'Booking Confirmed', message: 'Your ride from East Legon to Achimota Mall has been booked. Searching for drivers...', status: 'unread', type: 'booking', created_at: '2024-06-08T16:00:00' },
  { id: 'n4', user_id: 'u1', title: 'Payment Successful', message: 'GHS 48.00 paid via Card for your ride on June 7th.', status: 'unread', type: 'payment', created_at: '2024-06-07T14:56:00' },
  { id: 'n5', user_id: 'u1', title: 'Welcome to EMAGINE DRIVIN', message: 'Your account has been verified. Start booking rides today!', status: 'read', type: 'system', created_at: '2024-01-15T09:00:00' },
  { id: 'n6', user_id: 'du1', title: 'New Ride Request', message: 'Ride request from Esi Ofori: Atomic Junction → Makola Market. Fare: GHS 28.00', status: 'read', type: 'booking', created_at: '2024-06-08T08:50:00' },
  { id: 'n7', user_id: 'du1', title: 'Earnings Update', message: 'You earned GHS 35.00 from your last completed ride.', status: 'unread', type: 'payment', created_at: '2024-06-08T10:42:00' },
];

// ─── Analytics Data ───────────────────────────────────────────────────────────

export const MONTHLY_REVENUE = [
  { month: 'Jan', revenue: 8200, rides: 142 },
  { month: 'Feb', revenue: 9800, rides: 168 },
  { month: 'Mar', revenue: 11200, rides: 195 },
  { month: 'Apr', revenue: 10500, rides: 181 },
  { month: 'May', revenue: 13400, rides: 224 },
  { month: 'Jun', revenue: 7850, rides: 136 },
];

export const DAILY_REVENUE = [
  { day: 'Mon', revenue: 1240, rides: 22 },
  { day: 'Tue', revenue: 980, rides: 17 },
  { day: 'Wed', revenue: 1560, rides: 28 },
  { day: 'Thu', revenue: 1100, rides: 19 },
  { day: 'Fri', revenue: 1820, rides: 31 },
  { day: 'Sat', revenue: 2100, rides: 38 },
  { day: 'Sun', revenue: 890, rides: 15 },
];

export const VEHICLE_TYPE_DATA = [
  { name: 'Economy', value: 38, color: '#FFB800' },
  { name: 'Comfort', value: 32, color: '#4361EE' },
  { name: 'Premium', value: 22, color: '#7209B7' },
  { name: 'SUV', value: 8, color: '#06C167' },
];

export const DRIVER_EARNINGS_WEEKLY: EarningEntry[] = [
  { date: 'Mon', amount: 280, rides: 8 },
  { date: 'Tue', amount: 145, rides: 4 },
  { date: 'Wed', amount: 310, rides: 9 },
  { date: 'Thu', amount: 220, rides: 6 },
  { date: 'Fri', amount: 390, rides: 11 },
  { date: 'Sat', amount: 450, rides: 13 },
  { date: 'Sun', amount: 180, rides: 5 },
];

export const PAYMENT_METHOD_DATA = [
  { name: 'Mobile Money', value: 45, color: '#FFB800' },
  { name: 'Cash', value: 35, color: '#4361EE' },
  { name: 'Card', value: 20, color: '#7209B7' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export const vehicleTypeLabel: Record<VehicleType, string> = {
  economy: 'Economy',
  comfort: 'Comfort',
  premium: 'Premium',
  suv: 'SUV',
};

export const vehicleTypePrice: Record<VehicleType, number> = {
  economy: 2.5,
  comfort: 3.5,
  premium: 5.0,
  suv: 6.0,
};

export const vehicleTypeIcon: Record<VehicleType, string> = {
  economy: '🚗',
  comfort: '🚙',
  premium: '🏎️',
  suv: '🚐',
};

export const statusColor: Record<BookingStatus, string> = {
  pending: 'text-yellow-400 bg-yellow-400/10',
  accepted: 'text-blue-400 bg-blue-400/10',
  in_progress: 'text-emerald-400 bg-emerald-400/10',
  completed: 'text-gray-400 bg-gray-400/10',
  cancelled: 'text-red-400 bg-red-400/10',
};

export const driverStatusColor: Record<DriverStatus, string> = {
  pending: 'text-yellow-400 bg-yellow-400/10',
  approved: 'text-emerald-400 bg-emerald-400/10',
  rejected: 'text-red-400 bg-red-400/10',
  suspended: 'text-orange-400 bg-orange-400/10',
};

export function formatCurrency(amount: number): string {
  return `GHS ${amount.toFixed(2)}`;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}
