# GIS Minimarket Semarang

GIS (Geographic Information System) application for minimarket locations in Semarang city. This application provides an interactive map interface to view, search, and manage minimarket locations with detailed information.

## Features

- Interactive map with minimarket locations
- Search and filter functionality
- Detailed information modal for each location
- CRUD operations for managing minimarket data
- Responsive design for different screen sizes
- Statistics and popular products display

## Technologies Used

- Node.js
- Express.js
- Vue 3 (CDN)
- Leaflet.js
- SQLite
- HTML/CSS/JavaScript

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd gis-minimarket-semarang
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the application:
   ```bash
   npm start
   ```

## Usage

The application will be available at `http://localhost:3332`.

### Main Features:
- **Map View**: Browse minimarket locations on the interactive map
- **Search**: Filter locations by name, address, or products
- **Filter**: Filter by neighborhood (kelurahan)
- **CRUD Operations**: Add, edit, or delete minimarket data
- **Modal Details**: Click on markers or list items to view detailed information

### CRUD Operations:
- Click the "Add Minimarket" button to create new entries
- Use the "Edit" button in the list or modal to update existing entries
- Use the "Delete" button to remove entries

## API Endpoints

- `GET /api/minimarkets` - Get all minimarkets
- `GET /api/minimarkets/:id` - Get a specific minimarket
- `POST /api/minimarkets` - Create a new minimarket
- `PUT /api/minimarkets/:id` - Update a minimarket
- `DELETE /api/minimarkets/:id` - Delete a minimarket

## Database

The application uses SQLite to store minimarket data in a local database file (`database.sqlite`).

## Docker Support

The application includes Docker configuration for easy deployment.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT