export type RoomStatus = 'available' | 'occupied' | 'cleaning' | 'maintenance'
export type BookingStatus = 'pending_payment' | 'confirmed' | 'checked_in' | 'checked_out' | 'cancelled' | 'incomplete_payment'
export type AdminRole = 'owner' | 'manager' | 'front_desk'
export type PaymentPollStatus = 'pending' | 'confirmed' | 'incomplete_payment' | 'cancelled'

export interface RoomCategory {
  id: string; name: string; price_per_night: number; description: string; display_order: number;
}
export interface Room {
  id: string; room_number: string; floor: number; status: RoomStatus;
  cleaning_started_at: string | null; cleaning_eta_minutes: number | null;
  image_urls: string[]; categories: RoomCategory;
}
export interface Guest {
  name: string; phone: string; email?: string;
}
export interface Receipt {
  receipt_number: string; pdf_url: string; issued_at: string;
}
export interface Booking {
  id: string; booking_ref: string; payment_ref: string; status: BookingStatus;
  num_nights: number; price_per_night: number; total_amount: number;
  check_in_at: string; check_out_at: string; guests: Guest;
  rooms: { room_number: string; floor: number }; categories: { name: string }; receipts: Receipt[];
}
export interface DashboardStats {
  rooms: { available: number; occupied: number; cleaning: number; maintenance: number };
  bookingsLast30Days: number; revenueConfirmed: number;
}
export interface AdminUser {
  id: string; email: string; fullName: string; role: AdminRole; isActive: boolean;
}
