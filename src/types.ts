export interface Room {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  image_url: string;
  capacity: number;
  amenities: string;
  featured?: number;
}

export interface Booking {
  id?: number;
  guest_name: string;
  guest_email: string;
  check_in: string;
  check_out: string;
  guests_count: number;
  room_id: number;
  total_price: number;
  room_name?: string;
  room_price?: number;
  status?: string;
  created_at?: string;
}

export interface Review {
  id?: number;
  guest_name: string;
  rating: number;
  comment: string;
  created_at?: string;
}

export interface ContactMessage {
  id?: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at?: string;
}

export interface HotelStats {
  total_bookings: number;
  total_revenue: number;
  active_guests: number;
}
