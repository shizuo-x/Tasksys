# TasNet

A MERN stack application with AI-powered profile matching using DeepSeek API. The system allows clients to create development tasks and managers to assign suitable profiles using AI-powered matching.
  ++++++++ REPLACE

## Features

### Client Dashboard
- Create development tasks with title, description, due date, and skill requirements
- View all created tasks with status (pending/assigned/completed)
- See assigned profiles with green notification when a task is assigned

### Manager Dashboard
- View all pending tasks from clients
- Use DeepSeek AI to find the best matching profiles for each task
- View AI match scores and reasons for each profile
- Assign profiles to tasks with one click
- Add new developer profiles to the database
- Track assigned tasks

### Authentication
- Role-based access control (Client/Manager)
- Secure JWT authentication
- Protected routes based on user role

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, React Router
- **Backend**: Express.js, Node.js
- **Database**: MongoDB
- **AI Integration**: DeepSeek API
- **Deployment**: Docker Compose

## Prerequisites

- Docker and Docker Compose installed
- DeepSeek API key (get it from [https://platform.deepseek.com/](https://platform.deepseek.com/))

## Quick Start with Docker

1. **Clone the repository and navigate to the project directory**

2. **Set up environment variables**

   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your DeepSeek API key:
   ```
   DEEPSEEK_API_KEY=your_actual_deepseek_api_key_here
   ```

3. **Start the application**

   ```bash
   docker-compose up -d
   ```

   This will start:
   - MongoDB on port 27017
   - Backend API on port 5000
   - Frontend on port 3000

4. **Access the application**

   Open your browser and navigate to: [http://localhost:3000](http://localhost:3000)

## Manual Setup (Without Docker)

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   MONGO_URI=mongodb://localhost:27017/taskallocation
   JWT_SECRET=your_jwt_secret
   DEEPSEEK_API_KEY=your_deepseek_api_key
   ```

4. **Start MongoDB** (if not running)
   ```bash
   mongod
   ```

5. **Start the backend server**
   ```bash
   npm start
   ```

   The backend will run on [http://localhost:5000](http://localhost:5000)

### Frontend Setup

1. **Navigate to frontend directory** (in a new terminal)
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

   The frontend will run on [http://localhost:3000](http://localhost:3000)

## Usage Guide

### 1. Register Accounts

You'll need to create at least two accounts to test the full workflow:

**Client Account:**
- Go to Register page
- Select role: "Client"
- Create username and password

**Manager Account:**
- Go to Register page
- Select role: "Manager"
- Create username and password

### 2. Add Developer Profiles (Manager)

1. Login as Manager
2. Click "+ Add Profile" button
3. Add developer profiles with:
   - Name
   - Email
   - Skills (e.g., React, Node.js, Python, AWS)
   - Experience (e.g., 5 years in full-stack development)
   - Availability status

**Tip:** Add multiple profiles with different skill sets to test AI matching effectively.

### 3. Create Tasks (Client)

1. Logout and login as Client
2. Click "+ Create New Task" button
3. Fill in:
   - Title (e.g., "E-commerce Website Development")
   - Description (detailed project requirements)
   - Due Date
   - Skill Requirements (e.g., "React, Node.js, MongoDB, 3+ years experience")
4. Submit the task

The task will appear as "Pending" in your dashboard.

### 4. Assign Profiles (Manager)

1. Logout and login as Manager
2. View "Pending Tasks" section
3. Click "Search Suitable Profiles (AI)" on a task
4. Wait for DeepSeek AI to analyze and match profiles
5. View the matched profiles with:
   - Match score (percentage)
   - AI reasoning for the match
   - Profile details (name, email, skills)
6. Click "Assign [Profile Name]" on the best match

The task will move to "Assigned Tasks" section and the client will see the assigned profile.

### 5. View Assignment (Client)

1. Logout and login as Client
2. The task will now show:
   - Status: "assigned"
   - Green notification: "Assigned to: [Profile Name]"
   - Message: "Your project is now being worked on!"

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Tasks
- `POST /api/tasks` - Create task (Client only)
- `GET /api/tasks/my-tasks` - Get client's tasks (Client only)
- `GET /api/tasks/pending` - Get pending tasks (Manager only)
- `GET /api/tasks/all` - Get all tasks (Manager only)
- `POST /api/tasks/:id/match-profiles` - Match profiles using AI (Manager only)
- `POST /api/tasks/:id/assign` - Assign profile to task (Manager only)
- `GET /api/tasks/:id` - Get task by ID

### Profiles
- `POST /api/profiles` - Create profile (Manager only)
- `GET /api/profiles` - Get all profiles (Manager only)
- `GET /api/profiles/available` - Get available profiles (Manager only)
- `PUT /api/profiles/:id` - Update profile (Manager only)
- `DELETE /api/profiles/:id` - Delete profile (Manager only)

## Project Structure

```
taskallocation/
├── docker-compose.yml          # Docker Compose configuration
├── .env.example               # Environment variables template
├── README.md                  # This file
├── backend/
│   ├── package.json
│   ├── Dockerfile
│   ├── server.js              # Express server
│   ├── models/                # Mongoose models
│   │   ├── User.js
│   │   ├── Task.js
│   │   └── Profile.js
│   ├── routes/                # API routes
│   │   ├── auth.js
│   │   ├── tasks.js
│   │   └── profiles.js
│   └── middleware/            # Custom middleware
│       └── auth.js
└── frontend/
    ├── package.json
    ├── Dockerfile
    ├── vite.config.js
    ├── tailwind.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── context/
        │   └── AuthContext.jsx
        └── components/
            ├── Login.jsx
            ├── Register.jsx
            ├── ClientDashboard.jsx
            └── ManagerDashboard.jsx
```

## Docker Commands

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Stop and remove volumes (clean slate)
docker-compose down -v

# Rebuild services
docker-compose up -d --build
```

## Troubleshooting

### DeepSeek API Issues

If profile matching fails:
1. Verify your `DEEPSEEK_API_KEY` is correct in `.env`
2. Check you have sufficient API credits
3. Ensure you have added at least one available profile
4. Check Docker logs: `docker-compose logs backend`

### Database Connection Issues

If MongoDB fails to connect:
1. Check if MongoDB is running: `docker-compose ps`
2. Restart the services: `docker-compose restart`
3. Check logs: `docker-compose logs mongodb`

### Frontend Not Loading

If the frontend shows errors:
1. Check if backend is running: `curl http://localhost:5000/api/health`
2. Verify VITE_API_URL is set correctly
3. Clear browser cache and reload
4. Check frontend logs: `docker-compose logs frontend`

## Security Notes

⚠️ **Important for Production:**

1. Change `JWT_SECRET` in `.env` to a strong, random string
2. Use environment variables for all sensitive data
3. Implement rate limiting on API endpoints
4. Add input validation and sanitization
5. Use HTTPS in production
6. Implement proper error handling
7. Add logging and monitoring
8. Regularly update dependencies

## License

This project is for educational purposes.

## Support

For issues or questions, please refer to the troubleshooting section or check the Docker logs.