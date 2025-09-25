# भक्तिरसामृत (Bhaktirasamrta)

A multilingual content management system supporting Awadhi, Hindi, Sanskrit, and English languages.

## Project Structure

```
bhaktirasamrta/
├── frontend/
│   ├── frontend/          # React Vite application
│   └── backend/           # Node.js Express API
├── package.json           # Root package.json with scripts
└── README.md
```

## Features

- **Dashboard Layout**: Left sidebar navigation with main content area
- **Multi-language Support**: Awadhi, Hindi, Sanskrit, and English
- **Content Management**: Create and edit articles in multiple languages
- **PostgreSQL Database**: Configured for data persistence
- **Responsive Design**: Modern UI with sidebar navigation

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn

## Installation

1. Clone the repository
2. Install all dependencies:
   ```bash
   npm run install:all
   ```

## Database Setup

1. Create a PostgreSQL database named `bhaktirasamrta`
2. Update the database credentials in `frontend/backend/.env`:
   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=bhaktirasamrta
   DB_USER=your_username
   DB_PASSWORD=your_password
   ```

## Running the Application

### Development Mode
```bash
npm run dev
```
This will start both frontend (port 5173) and backend (port 5000) concurrently.

### Production Mode
```bash
npm run build
npm start
```

### Individual Components

#### Frontend only:
```bash
cd frontend/frontend
npm run dev
```

#### Backend only:
```bash
cd frontend/backend
npm run dev
```

## Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run build` - Build frontend for production
- `npm start` - Start both services in production mode
- `npm run install:all` - Install dependencies for both frontend and backend

## Languages

The system supports four languages:
- **English** (en)
- **हिन्दी** (hi) - Hindi
- **अवधी** (aw) - Awadhi
- **संस्कृत** (sa) - Sanskrit

## Technology Stack

### Frontend
- React 18
- Vite
- React Router DOM
- CSS Modules

### Backend
- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- CORS middleware

## Development

The project uses a modern development setup with:
- Hot reload for frontend (Vite)
- Automatic restart for backend (Nodemon)
- Concurrent execution of both services

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request