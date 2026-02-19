# FullStack React Project

A fullstack web application built with React and Node.js/Express, featuring a posts management system with real-time updates.

## Project Overview

This project demonstrates a complete fullstack architecture with:

- **Frontend**: React 18 with Vite for fast development and optimized builds
- **Backend**: Express.js REST API with CORS support
- **Features**: Create, view, and manage posts with a modern UI
- **Styling**: CSS Modules for component-scoped styling

## Tech Stack

### Frontend
- React 18.2
- Vite 3.1 (build tool)
- React Router DOM 7.13 (routing)
- React Icons
- CSS Modules

### Backend
- Node.js
- Express 4.18
- Body-parser middleware
- File-based data storage


## Dependencies & Libraries

### Frontend Dependencies
- **react** (^18.2.0) - Core React library for building UI components
- **react-dom** (^18.2.0) - React rendering for web browsers
- **react-icons** (^5.5.0) - Icon library for React components
- **react-router-dom** (^7.13.0) - Declarative routing for React applications

### Frontend Dev Dependencies
- **@vitejs/plugin-react** (^2.1.0) - Vite plugin for React support
- **vite** (^3.1.0) - Fast build tool and dev server
- **@types/react** (^18.0.17) - TypeScript type definitions for React
- **@types/react-dom** (^18.0.6) - TypeScript type definitions for React DOM

### Backend Dependencies
- **express** (^4.18.2) - Web framework for Node.js
- **body-parser** (^1.20.1) - Middleware for parsing request bodies

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd dummy-backend/dummy-backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:8080` (default Express port).

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd starting-project/starting-project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (default Vite port).

## Usage

1. Start the backend server first (it must be running for the frontend to fetch data)
2. Start the frontend development server
3. Open your browser to the URL shown in the terminal (typically `http://localhost:5173`)

## Development

### Frontend Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Backend Commands
- `npm start` - Start the Express server

## API Endpoints

- `GET /posts` - Retrieve all posts
- `GET /posts/:id` - Retrieve a specific post by ID
- `POST /posts` - Create a new post



