# College Event Management System

A comprehensive, real-time college event management platform designed specifically for the dynamic environment of modern educational institutions. Built using the MERN stack (MongoDB, Express.js, React.js, Node.js), it provides a centralized system for organizing and participating in college fests, workshops, and technical events.

## ✨ Key Features
- 🎫 **Full Event Lifecycle Management**: Create, update, delete, and manage events.
- 📝 **Easy Participant Registration**: Simple, one-click event registration for students.
- 📢 **Real-time Announcements**: Push live updates and announcements to all users instantly using Socket.IO.
- 🏆 **Live Gamified Leaderboards**: Dynamic leaderboards that update scores in real-time.
- 👥 **Role-based Access Control (RBAC)**: Distinct roles for Admins, Organizers, and Participants.
- 📱 **Instant Notifications**: Real-time notifications for event registrations and updates.
- 📊 **Analytics Dashboard**: Organizers can view registration statistics and engagement metrics.

## 🛠️ Technology Stack
- **Frontend**: React 19, Vite, TailwindCSS, Material UI (MUI), Redux Toolkit.
- **Backend**: Node.js, Express.js (Monolithic Architecture).
- **Database**: MongoDB with Mongoose (MongoDB Atlas).
- **Real-time Communication**: Socket.IO.
- **Authentication**: JWT (JSON Web Tokens).

## 🏁 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- MongoDB Atlas account (or local MongoDB)

### Installation Guide

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Nandani-yadav/college-management-system.git
   cd college-management-system
   ```

2. **Set up environment variables:**
   Create a `.env` file in the root directory with the following:
   ```env
   PORT=8000
   NODE_ENV=development
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRE=1d
   JWT_REFRESH_SECRET=your_refresh_secret
   JWT_REFRESH_EXPIRE=7d
   CLIENT_URL=http://localhost:5173
   ```

3. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

4. **Install frontend dependencies:**
   ```bash
   cd ../frontend
   npm install
   ```

5. **Run the backend:**
   ```bash
   cd ../backend
   npm run dev
   ```

6. **Run the frontend:**
   ```bash
   cd ../frontend
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

## 📜 License
This project is licensed under the MIT License. See the [LICENSE](LICENSE.md) file for details.
