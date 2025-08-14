# Quick Start Guide

## Prerequisites
- Java 17 or higher
- Maven 3.6 or higher  
- Node.js 16 or higher
- npm (comes with Node.js)

## Running the Application

### Option 1: Use the Start Script (Recommended for Windows)
1. Double-click `start.bat`
2. This will open two command windows - one for backend, one for frontend
3. Wait for both to fully start (may take a few minutes on first run)
4. Open http://localhost:3000 in your browser

### Option 2: Manual Start

#### Start Backend
```bash
cd backend
mvn spring-boot:run
```

#### Start Frontend (in a new terminal)
```bash
cd frontend
npm install
npm start
```

## Application URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080/api
- **H2 Database Console**: http://localhost:8080/api/h2-console
  - JDBC URL: `jdbc:h2:mem:testdb`
  - Username: (leave empty)
  - Password: (leave empty)

## Sample Data

The application automatically loads sample flights on startup including:
- Routes between major US cities (New York, Los Angeles, Chicago, Miami, etc.)
- Multiple airlines (American Airlines, United, Delta, Southwest, JetBlue)
- Various aircraft types and pricing

## How to Test

1. **Search Flights**: Try searching from "New York" to "Los Angeles" with tomorrow's date
2. **Book a Flight**: Select a flight and fill in passenger details
3. **View Booking**: Use the booking reference to view your reservation
4. **Cancel Booking**: Cancel the booking if needed

## Troubleshooting

- If backend fails to start, ensure Java 17+ is installed: `java -version`
- If frontend fails to start, ensure Node.js is installed: `node -version`
- If you see CORS errors, ensure both backend and frontend are running
- Check console logs for detailed error messages

## Database Note

The application uses H2 in-memory database by default for easy testing. Data will be lost when the application stops. To use PostgreSQL for persistent data, follow the setup instructions in the main README.md file.
