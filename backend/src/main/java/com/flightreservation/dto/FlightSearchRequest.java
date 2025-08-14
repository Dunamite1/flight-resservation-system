package com.flightreservation.dto;

import java.time.LocalDate;

public class FlightSearchRequest {
    private String origin;
    private String destination;
    private LocalDate departureDate;
    private Integer passengers;

    // Constructors
    public FlightSearchRequest() {}

    public FlightSearchRequest(String origin, String destination, LocalDate departureDate, Integer passengers) {
        this.origin = origin;
        this.destination = destination;
        this.departureDate = departureDate;
        this.passengers = passengers;
    }

    // Getters and Setters
    public String getOrigin() {
        return origin;
    }

    public void setOrigin(String origin) {
        this.origin = origin;
    }

    public String getDestination() {
        return destination;
    }

    public void setDestination(String destination) {
        this.destination = destination;
    }

    public LocalDate getDepartureDate() {
        return departureDate;
    }

    public void setDepartureDate(LocalDate departureDate) {
        this.departureDate = departureDate;
    }

    public Integer getPassengers() {
        return passengers;
    }

    public void setPassengers(Integer passengers) {
        this.passengers = passengers;
    }
}
