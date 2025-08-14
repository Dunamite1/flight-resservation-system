import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';

const FlightList = ({ flights, onSelectFlight }) => {
  const formatDateTime = (dateTimeString) => {
    const date = new Date(dateTimeString);
    return date.toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calculateDuration = (departure, arrival) => {
    const dep = new Date(departure);
    const arr = new Date(arrival);
    const diffMs = arr - dep;
    const diffHrs = Math.floor((diffMs % 86400000) / 3600000);
    const diffMins = Math.round(((diffMs % 86400000) % 3600000) / 60000);
    return `${diffHrs}h ${diffMins}m`;
  };

  if (flights.length === 0) {
    return (
      <Container className="mt-4">
        <Row className="justify-content-center">
          <Col md={8}>
            <Card>
              <Card.Body className="text-center">
                <h5>No flights found</h5>
                <p>Try adjusting your search criteria.</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col md={10}>
          <h4 className="mb-4">Available Flights ({flights.length})</h4>
          {flights.map((flight) => (
            <Card key={flight.id} className="mb-3 shadow-sm">
              <Card.Body>
                <Row className="align-items-center">
                  <Col md={2}>
                    <div className="text-center">
                      <h6 className="mb-0">{flight.airline}</h6>
                      <small className="text-muted">{flight.flightNumber}</small>
                      <br />
                      <small className="text-muted">{flight.aircraft}</small>
                    </div>
                  </Col>
                  <Col md={3}>
                    <div>
                      <h5 className="mb-0">{flight.origin}</h5>
                      <p className="mb-0">{formatDateTime(flight.departureTime)}</p>
                    </div>
                  </Col>
                  <Col md={2} className="text-center">
                    <small className="text-muted">
                      {calculateDuration(flight.departureTime, flight.arrivalTime)}
                    </small>
                    <div>
                      <hr style={{ margin: '5px 0' }} />
                    </div>
                    <small className="text-muted">Direct</small>
                  </Col>
                  <Col md={3}>
                    <div>
                      <h5 className="mb-0">{flight.destination}</h5>
                      <p className="mb-0">{formatDateTime(flight.arrivalTime)}</p>
                    </div>
                  </Col>
                  <Col md={2} className="text-center">
                    <div>
                      <h4 className="text-primary mb-1">${flight.price}</h4>
                      <Badge bg={flight.availableSeats > 10 ? 'success' : 'warning'}>
                        {flight.availableSeats} seats left
                      </Badge>
                      <div className="mt-2">
                        <Button
                          variant="primary"
                          onClick={() => onSelectFlight(flight)}
                          disabled={flight.availableSeats === 0}
                        >
                          {flight.availableSeats === 0 ? 'Sold Out' : 'Select'}
                        </Button>
                      </div>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))}
        </Col>
      </Row>
    </Container>
  );
};

export default FlightList;
