import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Movie, Theater, Showtime } from "./mock-data"

interface User {
  id: number
  username: string
  email: string
  fullName: string
  phone: string
}

interface AuthStore {
  user: User | null
  isAuthenticated: boolean
  login: (user: User) => void
  logout: () => void
}

interface Booking {
  id: string
  userId: number
  showtimeId: number
  seats: string[]
  totalAmount: number
  status: "confirmed" | "cancelled" | "completed"
  createdAt: string
  customerInfo: {
    name: string
    email: string
    phone: string
  }
  paymentMethod: string
}

interface BookingStore {
  selectedMovie: Movie | null
  selectedShowtime: Showtime | null
  selectedTheater: Theater | null
  selectedSeats: string[]
  totalAmount: number
  setSelectedMovie: (movie: Movie) => void
  setSelectedShowtime: (showtime: Showtime) => void
  setSelectedTheater: (theater: Theater) => void
  addSeat: (seat: string) => void
  removeSeat: (seat: string) => void
  clearBooking: () => void
  calculateTotal: (regularPrice: number, vipPrice: number, vipRows: number[]) => void
}

interface BookingManagementStore {
  bookings: Booking[]
  addBooking: (booking: Omit<Booking, "id" | "createdAt">) => void
  updateBookingStatus: (bookingId: string, status: Booking["status"]) => void
  getBookingsByUser: (userId: number) => Booking[]
  getBookingsByDate: (date: string) => Booking[]
  getTotalRevenue: () => number
}

interface UIStore {
  isLoading: boolean
  isMobileMenuOpen: boolean
  setLoading: (loading: boolean) => void
  toggleMobileMenu: () => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: "auth-storage",
    },
  ),
)

export const useBookingStore = create<BookingStore>((set, get) => ({
  selectedMovie: null,
  selectedShowtime: null,
  selectedTheater: null,
  selectedSeats: [],
  totalAmount: 0,
  setSelectedMovie: (movie) => set({ selectedMovie: movie }),
  setSelectedShowtime: (showtime) => set({ selectedShowtime: showtime }),
  setSelectedTheater: (theater) => set({ selectedTheater: theater }),
  addSeat: (seat) => {
    const { selectedSeats } = get()
    if (selectedSeats.length < 8 && !selectedSeats.includes(seat)) {
      set({ selectedSeats: [...selectedSeats, seat] })
    }
  },
  removeSeat: (seat) => {
    const { selectedSeats } = get()
    set({ selectedSeats: selectedSeats.filter((s) => s !== seat) })
  },
  clearBooking: () =>
    set({
      selectedMovie: null,
      selectedShowtime: null,
      selectedTheater: null,
      selectedSeats: [],
      totalAmount: 0,
    }),
  calculateTotal: (regularPrice, vipPrice, vipRows) => {
    const { selectedSeats } = get()
    const total = selectedSeats.reduce((sum, seat) => {
      const row = seat.charAt(0)
      const rowIndex = row.charCodeAt(0) - 65 // A=0, B=1, etc.
      const isVip = vipRows.includes(rowIndex)
      return sum + (isVip ? vipPrice : regularPrice)
    }, 0)
    set({ totalAmount: total })
  },
}))

export const useBookingManagementStore = create<BookingManagementStore>()(
  persist(
    (set, get) => ({
      bookings: [
        {
          id: "BK001",
          userId: 1,
          showtimeId: 1,
          seats: ["A5", "A6"],
          totalAmount: 150000,
          status: "confirmed",
          createdAt: new Date().toISOString(),
          customerInfo: {
            name: "Nguyễn Văn A",
            email: "nguyenvana@email.com",
            phone: "0901234567",
          },
          paymentMethod: "credit_card",
        },
        {
          id: "BK002",
          userId: 2,
          showtimeId: 6,
          seats: ["C10", "C11", "C12"],
          totalAmount: 240000,
          status: "confirmed",
          createdAt: new Date(Date.now() - 86400000).toISOString(), // Yesterday
          customerInfo: {
            name: "Trần Thị B",
            email: "tranthib@email.com",
            phone: "0912345678",
          },
          paymentMethod: "bank_transfer",
        },
        {
          id: "BK003",
          userId: 3,
          showtimeId: 10,
          seats: ["H8", "H9"],
          totalAmount: 270000,
          status: "completed",
          createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
          customerInfo: {
            name: "Lê Văn C",
            email: "levanc@email.com",
            phone: "0923456789",
          },
          paymentMethod: "e_wallet",
        },
      ],
      addBooking: (bookingData) => {
        const newBooking: Booking = {
          ...bookingData,
          id: `BK${String(Date.now()).slice(-6)}`,
          createdAt: new Date().toISOString(),
        }
        set((state) => ({ bookings: [...state.bookings, newBooking] }))
      },
      updateBookingStatus: (bookingId, status) => {
        set((state) => ({
          bookings: state.bookings.map((booking) => (booking.id === bookingId ? { ...booking, status } : booking)),
        }))
      },
      getBookingsByUser: (userId) => {
        return get().bookings.filter((booking) => booking.userId === userId)
      },
      getBookingsByDate: (date) => {
        return get().bookings.filter((booking) => booking.createdAt.startsWith(date))
      },
      getTotalRevenue: () => {
        return get()
          .bookings.filter((booking) => booking.status !== "cancelled")
          .reduce((total, booking) => total + booking.totalAmount, 0)
      },
    }),
    {
      name: "booking-management-storage",
    },
  ),
)

export const useUIStore = create<UIStore>((set) => ({
  isLoading: false,
  isMobileMenuOpen: false,
  setLoading: (loading) => set({ isLoading: loading }),
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
}))

export type { Booking }
