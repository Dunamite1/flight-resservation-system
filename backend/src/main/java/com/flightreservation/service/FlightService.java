package com.flightreservation.service;

import com.flightreservation.dto.FlightSearchRequest;
import com.flightreservation.model.Flight;
import com.flightreservation.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class FlightService {

    @Autowired
    private FlightRepository flightRepository;

    public List<Flight> searchFlights(FlightSearchRequest request) {
        LocalDateTime departureDateTime = request.getDepartureDate().atStartOfDay();
        return flightRepository.findAvailableFlights(
            request.getOrigin(),
            request.getDestination(),
            departureDateTime,
            request.getPassengers()
        );
    }

    public List<Flight> getAllFlights() {
        return flightRepository.findAll();
    }

    public Optional<Flight> getFlightById(Long id) {
        return flightRepository.findById(id);
    }

    public Flight saveFlight(Flight flight) {
        return flightRepository.save(flight);
    }

    public void deleteFlight(Long id) {
        flightRepository.deleteById(id);
    }

    public List<String> getAllOrigins() {
        return flightRepository.findDistinctOrigins();
    }

    public List<String> getAllDestinations() {
        return flightRepository.findDistinctDestinations();
    }

    public boolean updateAvailableSeats(Long flightId, int seatsToBook) {
        Optional<Flight> flightOpt = flightRepository.findById(flightId);
        if (flightOpt.isPresent()) {
            Flight flight = flightOpt.get();
            if (flight.getAvailableSeats() >= seatsToBook) {
                flight.setAvailableSeats(flight.getAvailableSeats() - seatsToBook);
                flightRepository.save(flight);
                return true;
            }
        }
        return false;
    }

    public void releaseSeats(Long flightId, int seatsToRelease) {
        Optional<Flight> flightOpt = flightRepository.findById(flightId);
        if (flightOpt.isPresent()) {
            Flight flight = flightOpt.get();
            flight.setAvailableSeats(flight.getAvailableSeats() + seatsToRelease);
            flightRepository.save(flight);
        }
    }
}
