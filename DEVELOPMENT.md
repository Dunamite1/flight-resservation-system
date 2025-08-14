# Flight Reservation System - Development Guide

## Quick Start

### Prerequisites
- Java 17+ (OpenJDK or Oracle JDK)
- Node.js 16+ and npm
- Maven 3.6+
- Git

### One-Click Setup
1. Double-click `start.bat` (Windows) or run `./start.sh` (Linux/Mac)
2. Wait for both services to start
3. Open http://localhost:3000 in your browser

## Manual Setup

### Backend (Spring Boot)
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
Backend runs on: http://localhost:8080

### Frontend (React)
```bash
cd frontend
npm install
npm start
```
Frontend runs on: http://localhost:3000

## Development URLs

- **Frontend Application**: http://localhost:3000
- **Backend API**: http://localhost:8080/api
- **H2 Database Console**: http://localhost:8080/api/h2-console
  - JDBC URL: `jdbc:h2:mem:testdb`
  - Username: `sa`
  - Password: (leave empty)

## Project Structure

### Backend (`/backend`)
```
src/main/java/com/flightreservation/
├── controller/          # REST API endpoints
├── service/            # Business logic
├── repository/         # Data access layer
├── model/             # JPA entities
├── dto/               # Data transfer objects
└── DataInitializer.java # Sample data loader
```

### Frontend (`/frontend`)
```
src/
├── components/         # React components
│   ├── FlightSearch.js    # Search form
│   ├── FlightList.js      # Results display
│   ├── BookingForm.js     # Booking form
│   └── BookingLookup.js   # Manage bookings
├── services/          # API service layer
└── App.js            # Main application
```

## API Endpoints

### Flights
- `POST /api/flights/search` - Search flights
- `GET /api/flights` - List all flights
- `GET /api/flights/{id}` - Get flight details
- `GET /api/flights/origins` - Get origin cities
- `GET /api/flights/destinations` - Get destination cities

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/reference/{ref}` - Get booking by reference
- `PUT /api/bookings/cancel/{ref}` - Cancel booking

## Database

The application uses H2 in-memory database by default for easy development. Sample data is automatically loaded on startup.

To switch to PostgreSQL:
1. Uncomment PostgreSQL configuration in `application.properties`
2. Comment out H2 configuration
3. Create PostgreSQL database: `flight_reservation`

## Testing

### Backend Tests
```bash
cd backend
mvn test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Building for Production

### Backend JAR
```bash
cd backend
mvn clean package
# Creates: target/flight-reservation-backend-0.0.1-SNAPSHOT.jar
```

### Frontend Build
```bash
cd frontend
npm run build
# Creates: build/ directory with static files
```

## Common Issues

### Port Already in Use
- Backend (8080): `netstat -ano | findstr :8080` then `taskkill /PID <pid> /F`
- Frontend (3000): `netstat -ano | findstr :3000` then `taskkill /PID <pid> /F`

### Maven/Node Not Found
- Add Maven and Node.js to your system PATH
- Restart your terminal/IDE after installation

### Database Connection Issues
- Check H2 console at http://localhost:8080/api/h2-console
- Verify JDBC URL: `jdbc:h2:mem:testdb`

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make changes and test thoroughly
4. Commit: `git commit -m "Add feature description"`
5. Push: `git push origin feature-name`
6. Create a Pull Request

## Technology Stack

**Backend:**
- Java 17
- Spring Boot 3.2.0
- Spring Data JPA
- H2/PostgreSQL
- Maven

**Frontend:**
- React 18
- React Bootstrap
- Axios
- React Router

## Features

- ✅ Flight search and filtering
- ✅ Real-time seat availability
- ✅ Booking creation and management
- ✅ Responsive design
- ✅ RESTful API
- ✅ Sample data initialization

## License

This project is open source and available under the [MIT License](LICENSE).
