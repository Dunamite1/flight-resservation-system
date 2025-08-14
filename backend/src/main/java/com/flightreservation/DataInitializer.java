package com.flightreservation;

import com.flightreservation.model.Flight;
import com.flightreservation.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private FlightRepository flightRepository;

    @Override
    public void run(String... args) throws Exception {
        if (flightRepository.count() == 0) {
            initializeFlights();
        }
    }

    private void initializeFlights() {
        // Sample flights
        Flight[] flights = {
            new Flight("AA101", "American Airlines", "New York", "Los Angeles", 
                      LocalDateTime.of(2024, 12, 15, 8, 0), 
                      LocalDateTime.of(2024, 12, 15, 12, 0), 
                      new BigDecimal("450.00"), 180, "Boeing 737"),
            
            new Flight("UA205", "United Airlines", "Chicago", "Miami", 
                      LocalDateTime.of(2024, 12, 16, 9, 30), 
                      LocalDateTime.of(2024, 12, 16, 13, 45), 
                      new BigDecimal("320.00"), 150, "Airbus A320"),
            
            new Flight("DL309", "Delta Airlines", "Los Angeles", "New York", 
                      LocalDateTime.of(2024, 12, 17, 14, 15), 
                      LocalDateTime.of(2024, 12, 17, 22, 30), 
                      new BigDecimal("480.00"), 200, "Boeing 757"),
            
            new Flight("SW156", "Southwest Airlines", "Dallas", "Phoenix", 
                      LocalDateTime.of(2024, 12, 18, 11, 0), 
                      LocalDateTime.of(2024, 12, 18, 13, 30), 
                      new BigDecimal("180.00"), 140, "Boeing 737"),
            
            new Flight("JB442", "JetBlue", "Boston", "Orlando", 
                      LocalDateTime.of(2024, 12, 19, 7, 45), 
                      LocalDateTime.of(2024, 12, 19, 11, 15), 
                      new BigDecimal("280.00"), 162, "Airbus A320"),
            
            new Flight("AA202", "American Airlines", "Miami", "Seattle", 
                      LocalDateTime.of(2024, 12, 20, 16, 20), 
                      LocalDateTime.of(2024, 12, 20, 20, 45), 
                      new BigDecimal("520.00"), 180, "Boeing 737"),
            
            new Flight("UA306", "United Airlines", "San Francisco", "Denver", 
                      LocalDateTime.of(2024, 12, 21, 10, 30), 
                      LocalDateTime.of(2024, 12, 21, 13, 45), 
                      new BigDecimal("250.00"), 150, "Airbus A319"),
            
            new Flight("DL410", "Delta Airlines", "Atlanta", "Las Vegas", 
                      LocalDateTime.of(2024, 12, 22, 13, 15), 
                      LocalDateTime.of(2024, 12, 22, 15, 30), 
                      new BigDecimal("380.00"), 200, "Boeing 757")
        };

        for (Flight flight : flights) {
            flightRepository.save(flight);
        }

        System.out.println("Sample flights have been initialized!");
    }
}
