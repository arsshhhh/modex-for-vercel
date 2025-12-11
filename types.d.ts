export type SeatStatus = 'AVAILABLE' | 'PENDING' | 'CONFIRMED' | 'FAILED';
export interface Show { id: string; name: string; startTime: string; totalSeats?: number; }
export interface Booking { id: string; showId: string; seats: number[]; status: SeatStatus; }