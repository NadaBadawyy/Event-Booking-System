# Evently - Event Booking Web Application Prototype

A full-stack event booking platform prototype built with React and Node.js.

## 🚀 Features

- **Dynamic Search & Filter**: Search events by title, and filter by Category, Location, and Date.
- **Complete Booking Flow**: 
  - Detailed event pages with ticket selection.
  - Interactive Shopping Cart (Update quantity, Remove items).
  - Secure Checkout process.
  - Order Confirmation with backend storage.
- **Modern UI/UX**: Premium design with glassmorphism, smooth animations (Framer Motion), and responsive layout.
- **Clean Architecture**: Separation of concerns between frontend (React), backend (Express), and data.

## 🛠️ Technology Stack

- **Frontend**: React.js, React Router, Lucide Icons, Framer Motion.
- **Backend**: Node.js, Express.
- **Styling**: Vanilla CSS with a custom design system.
- **Data**: JSON-based mock database.

## 🏁 Getting Started

### 1. Prerequisites
- Node.js (v16 or higher)
- npm

### 2. Running the Backend
```bash
cd server
npm install
npm run dev
```
The server will run on `http://localhost:5000`.

### 3. Running the Frontend
In the root directory:
```bash
npm install
npm run dev
```
The application will be available at `http://localhost:5173`.

## 📁 Project Structure

- `src/`: React frontend source code.
  - `components/`: Reusable UI components.
  - `pages/`: Full screen implementations.
  - `context/`: State management (Cart).
  - `services/`: API communication layer.
  - `styles/`: Global design system and CSS.
- `server/`: Node.js Express backend.
  - `data/`: JSON database for events and orders.
  - `index.js`: API endpoints and logic.

## 🧪 Sample Data
The project comes with a pre-populated `events.json` containing various events across categories like Music, Tech, Sports, and more.
# Event-Booking-System
