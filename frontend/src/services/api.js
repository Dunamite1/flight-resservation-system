import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const flightService = {
  searchFlights: (searchData) => api.post('/flights/search', searchData),
  getAllFlights: () => api.get('/flights'),
  getFlightById: (id) => api.get(`/flights/${id}`),
  getOrigins: () => api.get('/flights/origins'),
  getDestinations: () => api.get('/flights/destinations'),
};

export const bookingService = {
  createBooking: (bookingData) => api.post('/bookings', bookingData),
  getBookingByReference: (reference) => api.get(`/bookings/reference/${reference}`),
  getBookingsByEmail: (email) => api.get(`/bookings/email/${email}`),
  getAllBookings: () => api.get('/bookings'),
  cancelBooking: (reference) => api.put(`/bookings/cancel/${reference}`),
};

export default api;
