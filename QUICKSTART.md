# Quick Start Guide

This guide will help you get the Task Allocation System up and running in minutes.

## Prerequisites

- Docker and Docker Compose installed
- DeepSeek API key (free at https://platform.deepseek.com/)

## Step-by-Step Setup

### 1. Set Up DeepSeek API Key

1. Go to [https://platform.deepseek.com/](https://platform.deepseek.com/)
2. Sign up for a free account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the API key

### 2. Configure Environment Variables

Open the `.env` file in the project root and replace the placeholder:

```env
DEEPSEEK_API_KEY=your_actual_deepseek_api_key_here
```

### 3. Start the Application

Run this single command:

```bash
docker-compose up -d
```

This will:
- Pull and start MongoDB
- Build and start the backend
- Build and start the frontend

### 4. Access the Application

Open your browser: [http://localhost:3000](http://localhost:3000)

### 5. Create Your First Accounts

**Manager Account:**
1. Click "Register"
2. Username: `admin`
3. Password: `admin123`
4. Role: `Manager`
5. Click "Register"

**Client Account:**
1. Click "Register"
2. Username: `client1`
3. Password: `client123`
4. Role: `Client`
5. Click "Register"

### 6. Test the System

**Step 1: Add Developer Profiles (as Manager)**
1. Login as Manager (`admin` / `admin123`)
2. Click "+ Add Profile"
3. Add a few sample profiles with different skills
4. Or skip this - the system works without profiles too

**Step 2: Create a Task (as Client)**
1. Logout, then login as Client (`client1` / `client123`)
2. Click "+ Create New Task"
3. Fill in:
   - Title: `E-commerce Website`
   - Description: `Need a full-stack e-commerce platform`
   - Due Date: Select a future date
   - Skill Requirements: `React, Node.js, MongoDB, 3+ years experience`
4. Click "Create Task"

**Step 3: Assign a Profile (as Manager)**
1. Logout, then login as Manager (`admin` / `admin123`)
2. Find the "E-commerce Website" task under "Pending Tasks"
3. Click "Search Suitable Profiles (AI)"
4. Wait for DeepSeek AI to analyze and match profiles
5. Review the matched profiles with scores and reasons
6. Click "Assign [Profile Name]" on the best match

**Step 4: View Assignment (as Client)**
1. Logout, then login as Client (`client1` / `client123`)
2. See the green notification: "Assigned to: [Profile Name]"
3. Your task status is now "assigned"

## Troubleshooting

### "DeepSeek API Error"

**Problem:** Profile matching fails with API error

**Solution:**
1. Check `.env` file has correct API key
2. Verify API key has credits available
3. Ensure you have at least one available profile in database

### "Cannot Connect to Backend"

**Problem:** Frontend shows connection errors

**Solution:**
```bash
# Check if all containers are running
docker-compose ps

# View backend logs
docker-compose logs backend

# Restart services
docker-compose restart
```

### "MongoDB Connection Failed"

**Problem:** Backend can't connect to database

**Solution:**
```bash
# Restart MongoDB
docker-compose restart mongodb

# Check MongoDB logs
docker-compose logs mongodb
```

### Port Already in Use

**Problem:** Ports 3000, 5000, or 27017 already in use

**Solution:**
```bash
# Stop any services using these ports
# On Windows:
netstat -ano | findstr :3000
netstat -ano | findstr :5000
netstat -ano | findstr :27017

# Kill the process if needed
taskkill /PID <PID> /F

# Or use different ports in docker-compose.yml
```

## Common Use Cases

### Adding More Sample Profiles

After the system is running, you can add more profiles:

1. Login as Manager
2. Click "+ Add Profile"
3. Add profiles with diverse skills:
   - Frontend specialists (React, Vue, Angular)
   - Backend developers (Node.js, Python, Java)
   - Full-stack developers
   - DevOps engineers
   - Mobile developers

### Testing AI Matching

To see AI matching in action:

1. Create a task with specific requirements
2. Add profiles that match and don't match those requirements
3. Use the AI matching feature
4. See how DeepSeek ranks and explains matches

### Managing Multiple Clients

1. Create multiple client accounts
2. Each client sees only their own tasks
3. Manager sees all tasks from all clients
4. Assign profiles independently for each task

## Stopping the Application

When you're done:

```bash
# Stop all services
docker-compose down

# Stop and remove all data (clean slate)
docker-compose down -v
```

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Explore the API endpoints
- Customize the UI in `frontend/src/components/`
- Add more features to the backend in `backend/routes/`

## Support

If you encounter any issues:

1. Check Docker logs: `docker-compose logs -f`
2. Verify environment variables in `.env`
3. Ensure all services are running: `docker-compose ps`
4. Refer to the full README.md for detailed troubleshooting

---

**Enjoy using the Task Allocation System! 🚀**