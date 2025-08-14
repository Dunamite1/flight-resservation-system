package com.flightreservation.service;

import com.flightreservation.dto.BookingRequest;
import com.flightreservation.model.Booking;
import com.flightreservation.model.Flight;
import com.flightreservation.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private FlightService flightService;

    @Transactional
    public Booking createBooking(BookingRequest request) {
        Optional<Flight> flightOpt = flightService.getFlightById(request.getFlightId());
        if (!flightOpt.isPresent()) {
            throw new RuntimeException("Flight not found");
        }

        Flight flight = flightOpt.get();
        
        // Check seat availability
        if (flight.getAvailableSeats() < request.getNumberOfSeats()) {
            throw new RuntimeException("Not enough seats available");
        }

        // Calculate total amount
        BigDecimal totalAmount = flight.getPrice().multiply(new BigDecimal(request.getNumberOfSeats()));

        // Generate booking reference
        String bookingReference = generateBookingReference();

        // Create booking
        Booking booking = new Booking(
            bookingReference,
            request.getPassengerName(),
            request.getPassengerEmail(),
            request.getPassengerPhone(),
            flight,
            request.getNumberOfSeats(),
            totalAmount
        );

        // Update flight seats
        boolean seatsUpdated = flightService.updateAvailableSeats(flight.getId(), request.getNumberOfSeats());
        if (!seatsUpdated) {
            throw new RuntimeException("Failed to update flight seats");
        }

        return bookingRepository.save(booking);
    }

    public Optional<Booking> getBookingByReference(String bookingReference) {
        return bookingRepository.findByBookingReference(bookingReference);
    }

    public List<Booking> getBookingsByEmail(String email) {
        return bookingRepository.findByPassengerEmailOrderByBookingDateDesc(email);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    @Transactional
    public boolean cancelBooking(String bookingReference) {
        Optional<Booking> bookingOpt = bookingRepository.findByBookingReference(bookingReference);
        if (bookingOpt.isPresent()) {
            Booking booking = bookingOpt.get();
            booking.setStatus(Booking.BookingStatus.CANCELLED);
            
            // Release seats back to flight
            flightService.releaseSeats(booking.getFlight().getId(), booking.getNumberOfSeats());
            
            bookingRepository.save(booking);
            return true;
        }
        return false;
    }

    private String generateBookingReference() {
        return "FR-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
}
