import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Badge } from 'react-bootstrap';
import { bookingService } from '../services/api';

const BookingLookup = () => {
  const [bookingReference, setBookingReference] = useState('');
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLookup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setBooking(null);

    try {
      const response = await bookingService.getBookingByReference(bookingReference);
      setBooking(response.data);
    } catch (error) {
      console.error('Lookup failed:', error);
      if (error.response?.status === 404) {
        setError('Booking not found. Please check your booking reference.');
      } else {
        setError('Failed to lookup booking. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!booking) return;
    
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      setLoading(true);
      try {
        await bookingService.cancelBooking(booking.bookingReference);
        setSuccess('Booking cancelled successfully!');
        setBooking({ ...booking, status: 'CANCELLED' });
      } catch (error) {
        console.error('Cancel failed:', error);
        setError('Failed to cancel booking. Please try again.');
      } finally {
        setLoading(false);
      }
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

  const getStatusBadge = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return <Badge bg="success">Confirmed</Badge>;
      case 'CANCELLED':
        return <Badge bg="danger">Cancelled</Badge>;
      case 'PENDING':
        return <Badge bg="warning">Pending</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card>
            <Card.Header as="h4" className="text-center bg-info text-white">
              Manage Your Booking
            </Card.Header>
            <Card.Body>
              {success && <Alert variant="success">{success}</Alert>}
              {error && <Alert variant="danger">{error}</Alert>}

              <Form onSubmit={handleLookup} className="mb-4">
                <Form.Group className="mb-3">
                  <Form.Label>Booking Reference</Form.Label>
                  <Form.Control
                    type="text"
                    value={bookingReference}
                    onChange={(e) => setBookingReference(e.target.value.toUpperCase())}
                    placeholder="Enter your booking reference (e.g., FR-ABC12345)"
                    required
                  />
                  <Form.Text className="text-muted">
                    Enter the booking reference you received when you made your reservation.
                  </Form.Text>
                </Form.Group>
                <div className="text-center">
                  <Button
                    type="submit"
                    variant="info"
                    size="lg"
                    disabled={loading}
                  >
                    {loading ? 'Looking up...' : 'Find Booking'}
                  </Button>
                </div>
              </Form>

              {booking && (
                <Card className="border-primary">
                  <Card.Header className="d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">Booking Details</h5>
                    {getStatusBadge(booking.status)}
                  </Card.Header>
                  <Card.Body>
                    <Row>
                      <Col md={6}>
                        <h6>Booking Information</h6>
                        <p><strong>Reference:</strong> {booking.bookingReference}</p>
                        <p><strong>Passenger:</strong> {booking.passengerName}</p>
                        <p><strong>Email:</strong> {booking.passengerEmail}</p>
                        <p><strong>Phone:</strong> {booking.passengerPhone}</p>
                        <p><strong>Seats:</strong> {booking.numberOfSeats}</p>
                        <p><strong>Total Amount:</strong> ${booking.totalAmount}</p>
                        <p><strong>Booking Date:</strong> {formatDateTime(booking.bookingDate)}</p>
                      </Col>
                      <Col md={6}>
                        <h6>Flight Information</h6>
                        <p><strong>Flight:</strong> {booking.flight.airline} {booking.flight.flightNumber}</p>
                        <p><strong>Aircraft:</strong> {booking.flight.aircraft}</p>
                        <p><strong>Route:</strong> {booking.flight.origin} → {booking.flight.destination}</p>
                        <p><strong>Departure:</strong> {formatDateTime(booking.flight.departureTime)}</p>
                        <p><strong>Arrival:</strong> {formatDateTime(booking.flight.arrivalTime)}</p>
                        <p><strong>Price per seat:</strong> ${booking.flight.price}</p>
                      </Col>
                    </Row>

                    {booking.status === 'CONFIRMED' && (
                      <div className="text-center mt-3">
                        <Button
                          variant="danger"
                          onClick={handleCancel}
                          disabled={loading}
                        >
                          {loading ? 'Cancelling...' : 'Cancel Booking'}
                        </Button>
                      </div>
                    )}

                    {booking.status === 'CANCELLED' && (
                      <Alert variant="info" className="mt-3">
                        This booking has been cancelled. If you cancelled within 24 hours of booking, 
                        you should receive a full refund within 3-5 business days.
                      </Alert>
                    )}
                  </Card.Body>
                </Card>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default BookingLookup;
