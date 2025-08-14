package com.flightreservation.repository;

import com.flightreservation.model.Flight;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface FlightRepository extends JpaRepository<Flight, Long> {
    
    @Query("SELECT f FROM Flight f WHERE f.origin = :origin AND f.destination = :destination " +
           "AND DATE(f.departureTime) = DATE(:departureDate) AND f.availableSeats >= :passengers")
    List<Flight> findAvailableFlights(@Param("origin") String origin, 
                                    @Param("destination") String destination,
                                    @Param("departureDate") LocalDateTime departureDate,
                                    @Param("passengers") Integer passengers);

    Optional<Flight> findByFlightNumber(String flightNumber);

    List<Flight> findByOriginAndDestination(String origin, String destination);

    @Query("SELECT DISTINCT f.origin FROM Flight f ORDER BY f.origin")
    List<String> findDistinctOrigins();

    @Query("SELECT DISTINCT f.destination FROM Flight f ORDER BY f.destination")
    List<String> findDistinctDestinations();
}
