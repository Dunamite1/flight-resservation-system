import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';
import FlightSearch from './components/FlightSearch';
import FlightList from './components/FlightList';
import BookingForm from './components/BookingForm';
import BookingLookup from './components/BookingLookup';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [searchResults, setSearchResults] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);

  const handleSearchResults = (flights) => {
    setSearchResults(flights);
    setSelectedFlight(null);
    setShowBookingForm(false);
  };

  const handleSelectFlight = (flight) => {
    setSelectedFlight(flight);
    setShowBookingForm(true);
  };

  const handleBookingComplete = () => {
    setSearchResults([]);
    setSelectedFlight(null);
    setShowBookingForm(false);
  };

  const handleCancelBooking = () => {
    setShowBookingForm(false);
    setSelectedFlight(null);
  };

  const HomePage = () => {
    if (showBookingForm && selectedFlight) {
      return (
        <BookingForm
          flight={selectedFlight}
          onBookingComplete={handleBookingComplete}
          onCancel={handleCancelBooking}
        />
      );
    }

    return (
      <>
        <FlightSearch onSearchResults={handleSearchResults} />
        {searchResults.length > 0 && !showBookingForm && (
          <FlightList
            flights={searchResults}
            onSelectFlight={handleSelectFlight}
          />
        )}
      </>
    );
  };

  return (
    <Router>
      <div className="App">
        <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
          <Container>
            <Navbar.Brand as={Link} to="/">
              ✈️ Flight Reservation System
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link as={Link} to="/">
                  Search Flights
                </Nav.Link>
                <Nav.Link as={Link} to="/manage-booking">
                  Manage Booking
                </Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/manage-booking" element={<BookingLookup />} />
        </Routes>

        <footer className="bg-dark text-white text-center py-3 mt-5">
          <Container>
            <p className="mb-0">&copy; 2024 Flight Reservation System. All rights reserved.</p>
          </Container>
        </footer>
      </div>
    </Router>
  );
}

export default App;
