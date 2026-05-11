# Medication Reminder

A full-stack web application for managing medications with PWA notifications. Built with Node.js, Express.js, and vanilla JavaScript following the MVC pattern.

## Features

- **Authentication**: Secure login and signup with password hashing
- **Medication Management**: Full CRUD operations for medications
- **PWA Notifications**: Time-based medication reminders
- **Responsive Design**: Mobile-friendly interface
- **Offline Support**: Works offline with service worker
- **MVC Architecture**: Clean separation of concerns

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Database**: JSON Server (in-memory JSON file)
- **Authentication**: bcrypt + JWT
- **PWA**: Service Worker, Web Manifest

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## Installation

1. **Clone or download the project**
   ```bash
   cd medication-reminder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Setup and Running

### Method 1: Using npm scripts (Recommended)

1. **Start JSON Server** (in one terminal)
   ```bash
   npm run json-server
   ```
   This will start the JSON server on port 3001.

2. **Start the main application** (in another terminal)
   ```bash
   npm start
   ```
   This will start the Express server on port 3000.

3. **For development** (with auto-restart)
   ```bash
   npm run dev
   ```

### Method 2: Manual Setup

1. **Start JSON Server**
   ```bash
   npx json-server --watch db.json --port 3001
   ```

2. **Start Express Server**
   ```bash
   node server.js
   ```

## Access the Application

- **Main Application**: http://localhost:3000
- **JSON Server API**: http://localhost:3001
- **Login Page**: http://localhost:3000/login.html
- **Signup Page**: http://localhost:3000/signup.html
- **Dashboard**: http://localhost:3000/dashboard.html

## Default User

For testing purposes, there's a default user in the database:
- **Email**: admin@example.com
- **Password**: password

## Project Structure

```
medication-reminder/
├── controllers/           # MVC Controllers
│   ├── authController.js
│   └── medicationController.js
├── middleware/           # Custom middleware
│   └── auth.js
├── models/              # MVC Models
│   ├── User.js
│   └── Medication.js
├── routes/              # API Routes
│   ├── auth.js
│   └── medications.js
├── public/              # Frontend files
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── auth.js
│   │   └── dashboard.js
│   ├── images/
│   ├── login.html
│   ├── signup.html
│   ├── dashboard.html
│   ├── manifest.json
│   └── sw.js
├── db.json              # JSON Server database
├── package.json         # Dependencies and scripts
├── server.js            # Main Express server
└── README.md            # This file
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

### Medications
- `GET /api/medications` - Get all user medications (protected)
- `GET /api/medications/:id` - Get specific medication (protected)
- `POST /api/medications` - Create new medication (protected)
- `PUT /api/medications/:id` - Update medication (protected)
- `DELETE /api/medications/:id` - Delete medication (protected)

## Features Usage

### Adding Medications
1. Login to your account
2. Click "Add Medication" button
3. Fill in the medication details:
   - Name
   - Dosage (e.g., 500mg)
   - Frequency (Once daily, Twice daily, etc.)
   - Time(s) (e.g., 08:00 or 08:00, 21:00)
   - Start and End dates
   - Notes (optional)
4. Click "Save Medication"

### Managing Medications
- **Edit**: Click the "Edit" button on any medication card
- **Delete**: Click the "Delete" button to remove a medication
- **View**: All medications are displayed in a responsive grid layout

### Notifications
- The app checks for medication times every minute
- When it's time to take medication, a notification appears
- You can "Take Now" or snooze for later
- PWA notifications work even when the app is in the background

## PWA Features

- **Installable**: Can be installed as a mobile app
- **Offline Support**: Works without internet connection
- **Push Notifications**: Medication reminders
- **Responsive**: Optimized for all screen sizes

## Environment Variables

Create a `.env` file in the root directory:

```
PORT=3000
JWT_SECRET=your-secret-key-here
```

## Troubleshooting

### Common Issues

1. **Port already in use**
   - Change the port in `.env` file or use a different port
   - Kill processes using the port: `netstat -ano | findstr :3000`

2. **JSON Server not starting**
   - Ensure `db.json` exists in the root directory
   - Check if port 3001 is available

3. **Authentication errors**
   - Clear browser localStorage
   - Check if JWT_SECRET is set in environment

4. **Notifications not working**
   - Ensure you grant notification permissions
   - Check if the app is served over HTTPS (required for PWA notifications)

## Development Notes

- The application follows MVC pattern for clean architecture
- All API calls go through Express server (not directly to JSON Server)
- Passwords are hashed using bcrypt
- JWT tokens are used for authentication
- The frontend is responsive and follows modern UI/UX principles

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for learning or commercial purposes.
