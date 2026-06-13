import type { Room, RoomCategory, Booking, DashboardStats, AdminUser } from '@/types/api'

export const ROOM_CATEGORIES: RoomCategory[] = [
  { id: 'sapphire', name: 'The Sapphire Suite', price_per_night: 45000, description: 'Premium, king bed, balcony with panoramic city views', display_order: 1 },
  { id: 'gold', name: 'The Gold Standard', price_per_night: 35000, description: 'Deluxe room with stunning city view and modern amenities', display_order: 2 },
  { id: 'pearl', name: 'The Pearl Room', price_per_night: 25000, description: 'Standard room with serene garden view', display_order: 3 },
  { id: 'executive', name: 'The Executive Lounge', price_per_night: 55000, description: 'Penthouse suite with exclusive lounge access', display_order: 4 },
]

export const ROOMS: Room[] = [
  { id: 'r1', room_number: '201', floor: 2, status: 'available', cleaning_started_at: null, cleaning_eta_minutes: null, image_urls: [], categories: ROOM_CATEGORIES[0] },
  { id: 'r2', room_number: '202', floor: 2, status: 'occupied', cleaning_started_at: null, cleaning_eta_minutes: null, image_urls: [], categories: ROOM_CATEGORIES[0] },
  { id: 'r3', room_number: '203', floor: 2, status: 'available', cleaning_started_at: null, cleaning_eta_minutes: null, image_urls: [], categories: ROOM_CATEGORIES[1] },
  { id: 'r4', room_number: '101', floor: 1, status: 'available', cleaning_started_at: null, cleaning_eta_minutes: null, image_urls: [], categories: ROOM_CATEGORIES[2] },
  { id: 'r5', room_number: '102', floor: 1, status: 'cleaning', cleaning_started_at: new Date(Date.now() - 45 * 60000).toISOString(), cleaning_eta_minutes: 15, image_urls: [], categories: ROOM_CATEGORIES[2] },
  { id: 'r6', room_number: '301', floor: 3, status: 'available', cleaning_started_at: null, cleaning_eta_minutes: null, image_urls: [], categories: ROOM_CATEGORIES[3] },
  { id: 'r7', room_number: '302', floor: 3, status: 'maintenance', cleaning_started_at: null, cleaning_eta_minutes: null, image_urls: [], categories: ROOM_CATEGORIES[3] },
  { id: 'r8', room_number: '103', floor: 1, status: 'occupied', cleaning_started_at: null, cleaning_eta_minutes: null, image_urls: [], categories: ROOM_CATEGORIES[1] },
  { id: 'r9', room_number: '104', floor: 1, status: 'available', cleaning_started_at: null, cleaning_eta_minutes: null, image_urls: [], categories: ROOM_CATEGORIES[2] },
]

export const BOOKINGS: Booking[] = [
  { id: 'b1', booking_ref: 'HTL-20260613-A3F9', payment_ref: 'PAY-A3F9X7K2', status: 'confirmed', num_nights: 2, price_per_night: 25000, total_amount: 50000, check_in_at: '2026-06-15T14:00:00Z', check_out_at: '2026-06-17T11:00:00Z', guests: { name: 'John Doe', phone: '08012345678', email: 'john@example.com' }, rooms: { room_number: '101', floor: 1 }, categories: { name: 'The Pearl Room' }, receipts: [] },
  { id: 'b2', booking_ref: 'HTL-20260612-B8M1', payment_ref: 'PAY-B8M1P4Q9', status: 'checked_in', num_nights: 3, price_per_night: 45000, total_amount: 135000, check_in_at: '2026-06-13T14:00:00Z', check_out_at: '2026-06-16T11:00:00Z', guests: { name: 'Sarah Johnson', phone: '08098765432', email: 'sarah@example.com' }, rooms: { room_number: '201', floor: 2 }, categories: { name: 'The Sapphire Suite' }, receipts: [] },
  { id: 'b3', booking_ref: 'HTL-20260610-C5N3', payment_ref: 'PAY-C5N3R6T8', status: 'checked_out', num_nights: 1, price_per_night: 35000, total_amount: 35000, check_in_at: '2026-06-10T14:00:00Z', check_out_at: '2026-06-11T11:00:00Z', guests: { name: 'Michael Chen', phone: '08055551234', email: 'michael@example.com' }, rooms: { room_number: '203', floor: 2 }, categories: { name: 'The Gold Standard' }, receipts: [{ receipt_number: 'RCP-20260611-X7K2', pdf_url: '#', issued_at: '2026-06-11T11:30:00Z' }] },
  { id: 'b4', booking_ref: 'HTL-20260614-D2P7', payment_ref: 'PAY-D2P7S5V1', status: 'pending_payment', num_nights: 2, price_per_night: 55000, total_amount: 110000, check_in_at: '2026-06-18T14:00:00Z', check_out_at: '2026-06-20T11:00:00Z', guests: { name: 'Amara Okafor', phone: '08044449876', email: 'amara@example.com' }, rooms: { room_number: '301', floor: 3 }, categories: { name: 'The Executive Lounge' }, receipts: [] },
  { id: 'b5', booking_ref: 'HTL-20260611-E4Q8', payment_ref: 'PAY-E4Q8U3W5', status: 'cancelled', num_nights: 1, price_per_night: 25000, total_amount: 25000, check_in_at: '2026-06-14T14:00:00Z', check_out_at: '2026-06-15T11:00:00Z', guests: { name: 'David Smith', phone: '08077776543', email: 'david@example.com' }, rooms: { room_number: '104', floor: 1 }, categories: { name: 'The Pearl Room' }, receipts: [] },
]

export const DASHBOARD_STATS: DashboardStats = {
  rooms: { available: 4, occupied: 2, cleaning: 1, maintenance: 1 },
  bookingsLast30Days: 42, revenueConfirmed: 1475000,
}

export const ADMIN_USERS: AdminUser[] = [
  { id: 'u1', email: 'owner@diamondresidence.com', fullName: 'James Administrator', role: 'owner', isActive: true },
  { id: 'u2', email: 'manager@diamondresidence.com', fullName: 'Grace Manager', role: 'manager', isActive: true },
  { id: 'u3', email: 'frontdesk@diamondresidence.com', fullName: 'Peter Desk', role: 'front_desk', isActive: true },
]
