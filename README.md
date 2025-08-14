# Flight Reservation System

A full-stack web application for searching and booking flights, built with Spring Boot, React, and PostgreSQL.

## Features

- **Flight Search**: Search for flights by origin, destination, date, and number of passengers
- **Flight Booking**: Book tickets with passenger information
- **Seat Management**: Real-time seat availability tracking
- **Booking Management**: View and cancel bookings using booking reference
- **Responsive Design**: Mobile-friendly interface using Bootstrap

## Tech Stack

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Data JPA
- PostgreSQL
- Maven

### Frontend
- React 18
- React Bootstrap
- Axios
- React Router

## Project Structure

```
flight-reservation-system/
├── backend/                 # Spring Boot API
│   ├── src/main/java/
│   │   └── com/flightreservation/
│   │       ├── controller/  # REST Controllers
│   │       ├── service/     # Business Logic
│   │       ├── repository/  # Data Access
│   │       ├── model/       # Entity Models
│   │       └── dto/         # Data Transfer Objects
│   └── pom.xml
├── frontend/                # React Application
│   ├── src/
│   │   ├── components/      # React Components
│   │   └── services/        # API Services
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Java 17 or higher
- Node.js 16 or higher
- PostgreSQL 12 or higher
- Maven 3.6 or higher

### Database Setup

1. Install PostgreSQL and create a database:
```sql
CREATE DATABASE flight_reservation;
CREATE USER postgres WITH PASSWORD 'password';
GRANT ALL PRIVILEGES ON DATABASE flight_reservation TO postgres;
```

2. Update database configuration in `backend/src/main/resources/application.properties` if needed.

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Build and run the Spring Boot application:
```bash
mvn clean install
mvn spring-boot:run
```

The backend will start on http://localhost:8080

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will start on http://localhost:3000

## API Endpoints

### Flight Endpoints
- `POST /api/flights/search` - Search flights
- `GET /api/flights` - Get all flights
- `GET /api/flights/{id}` - Get flight by ID
- `GET /api/flights/origins` - Get all origin cities
- `GET /api/flights/destinations` - Get all destination cities

### Booking Endpoints
- `POST /api/bookings` - Create booking
- `GET /api/bookings/reference/{reference}` - Get booking by reference
- `PUT /api/bookings/cancel/{reference}` - Cancel booking

## Usage

1. **Search Flights**: Enter origin, destination, date, and number of passengers
2. **View Results**: Browse available flights with pricing and seat availability
3. **Book Flight**: Select a flight and fill in passenger details
4. **Manage Booking**: Use booking reference to view or cancel reservations

## Sample Data

The application includes sample flight data that's automatically loaded on startup, including flights from major US cities with different airlines.

## Features Implemented

✅ Flight search with filters
✅ Real-time seat availability
✅ Booking creation and management
✅ Booking cancellation
✅ Responsive UI design
✅ Error handling
✅ Data validation
✅ RESTful API design
✅ Database persistence
✅ Sample data initialization

## Future Enhancements

- User authentication and profiles
- Payment processing integration
- Email notifications
- Flight status updates
- Multi-city and round-trip booking
- Admin panel for flight management
- Reporting and analytics
