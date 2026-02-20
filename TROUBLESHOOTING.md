# Troubleshooting Guide

## Application Status: ✅ All Services Running

- **Frontend**: Running on http://localhost:3000 (Vite dev server)
- **Backend**: Running on http://localhost:5000 (Express API)
- **MongoDB**: Running on port 27017 (Connected)

## Accessing the Application

### If localhost:3000 doesn't open:

**Try these solutions in order:**

1. **Check if browser is actually loading the page**
   - Open browser and navigate to: http://localhost:3000
   - Wait 10-15 seconds for initial load
   - If you see a white screen, check browser console (F12) for errors

2. **Clear browser cache and cookies**
   - Chrome: Ctrl+Shift+Delete
   - Firefox: Ctrl+Shift+Delete
   - Try again after clearing

3. **Try different browser**
   - Chrome, Firefox, Edge
   - Incognito/Private mode

4. **Check Windows Firewall**
   - Windows may be blocking port 3000
   - Temporarily disable firewall to test
   - Or add exception for port 3000

5. **Check if port 3000 is actually listening**
   ```bash
   # Run in PowerShell:
   netstat -ano | findstr :3000
   ```
   - Should show: `TCP 0.0.0.0:3000 ... LISTENING`

## Common Issues and Solutions

### Issue: "This site can't be reached" or "Connection refused"

**Solution 1: Restart Docker services**
```bash
docker-compose down
docker-compose up -d
```

**Solution 2: Check container logs**
```bash
# Check frontend logs
docker-compose logs frontend

# Check backend logs
docker-compose logs backend
```

**Solution 3: Check all containers are running**
```bash
docker-compose ps
```
All should show "Up" status

### Issue: Frontend shows errors in browser console

**Common error: "net::ERR_CONNECTION_REFUSED"**

This means frontend can't connect to backend. Check:
1. Backend is running: `docker-compose ps` (should show "Up")
2. Backend logs: `docker-compose logs backend` (should show "MongoDB Connected")

**Common error: "404 Not Found" or "Network Error"**

Frontend API URL might be wrong. Verify in browser console:
- Network tab should show requests to `http://localhost:5000/api/...`
- If different, check frontend environment variables

### Issue: Backend shows "MongoDB Connection Error"

**Solution: Restart MongoDB**
```bash
docker-compose restart mongodb
```

**Solution: Check MongoDB logs**
```bash
docker-compose logs mongodb
```

### Issue: DeepSeek API errors

**Error: "Failed to match profiles" or API errors**

**Solution 1: Verify API key**
- Check `.env` file has correct DeepSeek API key
- Ensure no extra spaces or quotes around the key

**Solution 2: Check API key is valid**
- Visit https://platform.deepseek.com/
- Sign in and check API key status
- Ensure you have available credits

**Solution 3: Ensure profiles exist**
- Login as Manager
- Add at least one available profile
- Profile must have `availability: true`

### Issue: Can't login or register

**Solution 1: Check backend is responding**
```bash
# In browser, navigate to:
http://localhost:5000/api/health
```
Should return: `{"status":"ok","message":"Server is running"}`

**Solution 2: Check browser console for errors**
- Press F12 to open DevTools
- Look at Console tab
- Note any red error messages

**Solution 3: Clear localStorage**
- Press F12
- Go to Application tab
- Find Local Storage
- Delete all entries
- Refresh page

### Issue: Tasks not saving or loading

**Solution 1: Check MongoDB connection**
- Backend logs should show: "✅ MongoDB Connected"
- If not, restart: `docker-compose restart backend mongodb`

**Solution 2: Check JWT token**
- Open browser DevTools (F12)
- Application tab → Local Storage
- Look for "token" key
- If missing, logout and login again

**Solution 3: Check role permissions**
- Clients can only create and view their own tasks
- Managers can view all tasks and assign profiles
- Verify you're logged in with correct role

### Issue: Port already in use

**Error: "Port 3000/5000/27017 is already allocated"**

**Solution 1: Find and kill process**
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Note the PID (last column)
# Kill the process
taskkill /PID <PID> /F
```

**Solution 2: Use different ports**
Edit `docker-compose.yml`:
```yaml
services:
  frontend:
    ports:
      - "3001:3000"  # Use 3001 instead of 3000
  backend:
    ports:
      - "5001:5000"  # Use 5001 instead of 5000
  mongodb:
    ports:
      - "27018:27017"  # Use 27018 instead of 27017
```
Then access: http://localhost:3001

## Reset to Clean State

If nothing works, do a complete reset:

```bash
# Stop all services and remove volumes
docker-compose down -v

# Rebuild from scratch
docker-compose up -d --build
```

⚠️ **Warning:** This will delete all data (users, tasks, profiles)

## Docker Commands Reference

```bash
# View all containers status
docker-compose ps

# View logs for specific service
docker-compose logs frontend
docker-compose logs backend
docker-compose logs mongodb

# Follow logs in real-time
docker-compose logs -f frontend

# Restart a specific service
docker-compose restart frontend

# Restart all services
docker-compose restart

# Stop all services
docker-compose down

# Stop and remove all data (clean slate)
docker-compose down -v

# Rebuild and restart
docker-compose up -d --build
```

## Getting Help

### Collect diagnostic information:

1. **Container status:**
   ```bash
   docker-compose ps > status.txt
   ```

2. **All logs:**
   ```bash
   docker-compose logs > all-logs.txt
   ```

3. **Browser console errors:**
   - Press F12
   - Screenshot or copy Console tab errors

4. **Network tab errors:**
   - Press F12
   - Go to Network tab
   - Screenshot failed requests

### What to report:

1. What were you trying to do?
2. What happened instead?
3. Browser and version (Chrome/Firefox/Edge)
4. Windows version
5. Screenshots of errors
6. Diagnostic files (status.txt, all-logs.txt)

## Known Limitations

- **No data persistence between container rebuilds** (unless volumes are properly configured)
- **DeepSeek API rate limits** may affect profile matching
- **Concurrent users** not tested for production load
- **Real-time updates** not implemented (no websockets)
- **Email notifications** not implemented

## Performance Tips

1. **Close unnecessary browser tabs**
   - Free up system resources

2. **Use modern browser**
   - Chrome 90+, Firefox 88+, Edge 90+

3. **Check system resources**
   - Ensure Docker has enough memory (4GB+ recommended)
   - Close other heavy applications

4. **Network connection**
   - Stable internet required for DeepSeek API calls
   - Slow networks may delay AI matching

## Security Best Practices

For production deployment:

1. **Change JWT_SECRET** in `.env` to a strong random string
2. **Use HTTPS** instead of HTTP
3. **Enable rate limiting** on API endpoints
4. **Implement input validation** and sanitization
5. **Regular security updates** of dependencies
6. **Use environment variables** for all sensitive data
7. **Enable CORS** only for trusted domains
8. **Implement logging** and monitoring
9. **Regular backups** of MongoDB data
10. **Use production-grade database** (not localhost)

---

**Still having issues?** Check the main README.md or review the QUICKSTART.md for setup instructions.