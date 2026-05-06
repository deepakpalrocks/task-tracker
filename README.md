# Task Tracker App

A full-stack Task Tracker mobile application built with **React Native (Expo)** and a custom **Node.js + Express** backend using **MongoDB**.

## Tech Stack

| Layer            | Technology                          |
| ---------------- | ----------------------------------- |
| Mobile           | React Native (Expo) + TypeScript    |
| Navigation       | Expo Router                         |
| State Management | TanStack Query (React Query)        |
| Backend          | Node.js + Express.js + TypeScript   |
| Database         | MongoDB + Mongoose                  |
| Auth             | JWT (JSON Web Tokens) + bcrypt      |
| Validation       | Zod                                 |

## Project Structure

```
task-tracker/
├── backend/                # Express API server
│   └── src/
│       ├── config/         # Database connection
│       ├── middleware/      # JWT auth middleware
│       ├── models/         # Mongoose schemas (User, Task)
│       ├── routes/         # API route handlers
│       ├── validators/     # Zod validation schemas
│       └── index.ts        # Entry point
├── mobile/                 # Expo React Native app
│   ├── app/
│   │   ├── (auth)/         # Login & Signup screens
│   │   ├── (app)/          # Main task screen (protected)
│   │   └── _layout.tsx     # Root layout (providers)
│   ├── components/         # TaskItem, CreateTaskModal
│   ├── context/            # AuthContext (login state)
│   ├── lib/                # API client, TanStack Query hooks
│   └── types/              # TypeScript interfaces
└── README.md
```

## Features

- **Authentication**: Signup and Login with JWT tokens
- **Task CRUD**: Create, Read, Update, Delete tasks
- **Mark Complete**: Toggle task completion status
- **Edit Task**: Tap a task to edit title/description
- **Filter Tasks**: All / Pending / Completed tabs
- **Pull-to-Refresh**: Swipe down to refresh task list
- **Empty State**: Friendly message when no tasks exist
- **Loading & Error States**: Spinner during loads, error message on failure
- **Persistent Login**: Token stored in AsyncStorage, auto-login on app restart

## API Endpoints

| Method   | Endpoint       | Description           | Auth Required |
| -------- | -------------- | --------------------- | ------------- |
| `POST`   | `/auth/signup`  | Register a new user   | No            |
| `POST`   | `/auth/login`   | Login and get token   | No            |
| `GET`    | `/tasks`        | Get all user's tasks  | Yes           |
| `POST`   | `/tasks`        | Create a new task     | Yes           |
| `PATCH`  | `/tasks/:id`    | Update a task         | Yes           |
| `DELETE` | `/tasks/:id`    | Delete a task         | Yes           |

## Setup & Running

### Prerequisites

- **Node.js** (v18+)
- **MongoDB** running locally or a MongoDB Atlas connection string
- **Expo CLI**: `npm install -g expo-cli` (or use `npx expo`)
- **Expo Go** app on your phone (for testing on a physical device)

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file (or use the provided one):

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/task-tracker
JWT_SECRET=your-secret-key-change-this
```

Start the server:

```bash
npm run dev
```

The API will run at `http://localhost:5000`.

### 2. Mobile Setup

```bash
cd mobile
npm install --legacy-peer-deps
```

**Configure the API URL** in `lib/api.ts`:

- Android Emulator: `http://10.0.2.2:5000` (default)
- iOS Simulator: `http://localhost:5000`
- Physical Device: Use your computer's LAN IP (e.g., `http://192.168.1.100:5000`)

Start the Expo dev server:

```bash
npx expo start
```

Then:
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Scan the QR code with Expo Go for a physical device

## Testing the App

1. Start MongoDB and the backend server
2. Start the Expo dev server
3. Open the app — you'll see the Login screen
4. Tap "Sign Up" to create an account
5. Create tasks using the + button
6. Tap the checkbox to mark tasks complete
7. Tap a task to edit it
8. Swipe to delete or use the X button
9. Use filter tabs to view All / Pending / Completed tasks
10. Pull down to refresh the task list
