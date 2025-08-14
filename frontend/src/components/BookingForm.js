import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Modal } from 'react-bootstrap';
import { bookingService } from '../services/api';

const BookingForm = ({ flight, onBookingComplete, onCancel }) => {
  const [bookingData, setBookingData] = useState({
    passengerName: '',
    passengerEmail: '',
    passengerPhone: '',
    numberOfSeats: 1
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [bookingResult, setBookingResult] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const bookingRequest = {
        flightId: flight.id,
        ...bookingData,
        numberOfSeats: parseInt(bookingData.numberOfSeats)
      };

      const response = await bookingService.createBooking(bookingRequest);
      setBookingResult(response.data);
      setShowConfirmation(true);
    } catch (error) {
      console.error('Booking failed:', error);
      setError(error.response?.data || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatDateTime = (dateTimeString) => {
    const date = new Date(dateTimeString);
    return date.toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const totalPrice = flight.price * bookingData.numberOfSeats;

  return (
    <>
      <Container className="mt-4">
        <Row className="justify-content-center">
          <Col md={8}>
            <Card>
              <Card.Header as="h4" className="text-center bg-success text-white">
                Book Your Flight
              </Card.Header>
              <Card.Body>
                {/* Flight Details */}
                <Card className="mb-4 bg-light">
                  <Card.Body>
                    <h5>Flight Details</h5>
                    <Row>
                      <Col md={6}>
                        <p><strong>Flight:</strong> {flight.airline} {flight.flightNumber}</p>
                        <p><strong>Aircraft:</strong> {flight.aircraft}</p>
                        <p><strong>Route:</strong> {flight.origin} → {flight.destination}</p>
                      </Col>
                      <Col md={6}>
                        <p><strong>Departure:</strong> {formatDateTime(flight.departureTime)}</p>
                        <p><strong>Arrival:</strong> {formatDateTime(flight.arrivalTime)}</p>
                        <p><strong>Price per seat:</strong> ${flight.price}</p>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>

                {error && <Alert variant="danger">{error}</Alert>}

                {/* Booking Form */}
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Passenger Name *</Form.Label>
                        <Form.Control
                          type="text"
                          name="passengerName"
                          value={bookingData.passengerName}
                          onChange={handleInputChange}
                          placeholder="Enter full name"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email *</Form.Label>
                        <Form.Control
                          type="email"
                          name="passengerEmail"
                          value={bookingData.passengerEmail}
                          onChange={handleInputChange}
                          placeholder="Enter email address"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Phone Number *</Form.Label>
                        <Form.Control
                          type="tel"
                          name="passengerPhone"
                          value={bookingData.passengerPhone}
                          onChange={handleInputChange}
                          placeholder="Enter phone number"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Number of Seats</Form.Label>
                        <Form.Control
                          as="select"
                          name="numberOfSeats"
                          value={bookingData.numberOfSeats}
                          onChange={handleInputChange}
                        >
                          {[...Array(Math.min(flight.availableSeats, 9))].map((_, i) => (
                            <option key={i + 1} value={i + 1}>
                              {i + 1} seat{i > 0 ? 's' : ''}
                            </option>
                          ))}
                        </Form.Control>
                      </Form.Group>
                    </Col>
                  </Row>

                  {/* Total Price */}
                  <Card className="mb-4 bg-info text-white">
                    <Card.Body className="text-center">
                      <h4>Total Price: ${totalPrice.toFixed(2)}</h4>
                      <p className="mb-0">{bookingData.numberOfSeats} seat(s) × ${flight.price}</p>
                    </Card.Body>
                  </Card>

                  <Row>
                    <Col md={6}>
                      <Button
                        variant="secondary"
                        size="lg"
                        className="w-100"
                        onClick={onCancel}
                        disabled={loading}
                      >
                        Back to Search
                      </Button>
                    </Col>
                    <Col md={6}>
                      <Button
                        type="submit"
                        variant="success"
                        size="lg"
                        className="w-100"
                        disabled={loading}
                      >
                        {loading ? 'Processing...' : 'Confirm Booking'}
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Confirmation Modal */}
      <Modal show={showConfirmation} onHide={() => setShowConfirmation(false)} size="lg" centered>
        <Modal.Header closeButton className="bg-success text-white">
          <Modal.Title>Booking Confirmed!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {bookingResult && (
            <div className="text-center">
              <h4 className="text-success mb-4">Your flight has been booked successfully!</h4>
              <Card className="mb-3">
                <Card.Body>
                  <h5>Booking Details</h5>
                  <p><strong>Booking Reference:</strong> <span className="text-primary">{bookingResult.bookingReference}</span></p>
                  <p><strong>Passenger:</strong> {bookingResult.passengerName}</p>
                  <p><strong>Email:</strong> {bookingResult.passengerEmail}</p>
                  <p><strong>Phone:</strong> {bookingResult.passengerPhone}</p>
                  <p><strong>Seats:</strong> {bookingResult.numberOfSeats}</p>
                  <p><strong>Total Amount:</strong> ${bookingResult.totalAmount}</p>
                </Card>
              </Card>
              <Alert variant="info">
                <strong>Important:</strong> Please save your booking reference number. 
                You will need it to manage your booking.
              </Alert>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={() => {
            setShowConfirmation(false);
            onBookingComplete();
          }}>
            Book Another Flight
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default BookingForm;
