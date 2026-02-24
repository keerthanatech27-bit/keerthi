# Installation Guide

Complete installation instructions for LeafLens Backend.

## Prerequisites

Before you begin, ensure you have:

- **Node.js** (v14.0.0 or higher)
- **npm** (v6.0.0 or higher)
- **Git** (for cloning the repository)

### Check Prerequisites

```bash
node --version    # Should be v14.0.0 or higher
npm --version     # Should be v6.0.0 or higher
git --version     # Any recent version
```

## Installation Methods

### Method 1: Quick Install (Recommended)

```bash
# 1. Clone or download the project
cd your-project-directory

# 2. Install dependencies
npm install

# 3. Verify setup
npm run verify

# 4. Configure environment
cp .env.example .env

# 5. Start development server
npm run dev
```

### Method 2: Step-by-Step Install

#### Step 1: Get the Code

**Option A: Clone from Git**
```bash
git clone https://github.com/your-username/leaflens-backend.git
cd leaflens-backend
```

**Option B: Download ZIP**
1. Download the project ZIP file
2. Extract to your desired location
3. Open terminal in the extracted folder

#### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- express (^4.18.2)
- cors (^2.8.5)
- multer (^1.4.5-lts.1)
- dotenv (^16.3.1)
- nodemon (^3.0.1) - dev dependency

#### Step 3: Verify Installation

```bash
npm run verify
```

This checks:
- All required files are present
- Directory structure is correct
- Dependencies are installed

#### Step 4: Configure Environment

```bash
# Copy example environment file
cp .env.example .env

# Edit .env if needed (optional)
# Default values work out of the box
```

#### Step 5: Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

You should see:
```
🌿 LeafLens API running on port 3000
📍 http://localhost:3000
```

#### Step 6: Test the API

Open a new terminal and run:
```bash
npm test
```

Or visit in your browser:
```
http://localhost:3000/api/health
```

## Troubleshooting

### Issue: Port 3000 already in use

**Solution 1**: Change port in `.env`
```bash
PORT=3001
```

**Solution 2**: Kill process using port 3000
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Issue: npm install fails

**Solution**: Clear npm cache and retry
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Issue: Permission denied

**Solution**: Use sudo (Mac/Linux) or run as Administrator (Windows)
```bash
# Mac/Linux
sudo npm install

# Windows: Run terminal as Administrator
```

### Issue: Module not found

**Solution**: Ensure you're in the correct directory
```bash
pwd  # Should show project directory
ls   # Should show server.js, package.json, etc.
```

### Issue: CORS errors in frontend

**Solution**: Ensure backend is running and CORS is enabled
1. Check backend is running: `http://localhost:3000/api/health`
2. Verify CORS is enabled in `server.js` (it is by default)
3. Check frontend is using correct API URL

## Verification Checklist

After installation, verify:

- [ ] `npm run verify` passes
- [ ] Server starts without errors
- [ ] `http://localhost:3000` returns API info
- [ ] `http://localhost:3000/api/health` returns health status
- [ ] `npm test` runs successfully
- [ ] Frontend can connect to backend

## Directory Structure After Installation

```
leaflens-backend/
├── node_modules/          # Dependencies (created by npm install)
├── uploads/               # Upload directory (created automatically)
├── routes/                # API routes
├── services/              # Business logic
├── data/                  # Disease database
├── middleware/            # Middleware functions
├── server.js              # Main server
├── package.json           # Dependencies
├── .env                   # Environment config (you create this)
└── [documentation files]
```

## Environment Variables

Default `.env` configuration:

```bash
PORT=3000
NODE_ENV=development

# ML Model Configuration (for future)
MODEL_PATH=./models/plant-disease-model.h5
MODEL_TYPE=tensorflow

# File Upload Configuration
MAX_FILE_SIZE=10485760
ALLOWED_FILE_TYPES=image/jpeg,image/jpg,image/png,image/webp

# CORS Configuration
CORS_ORIGIN=*
```

## Optional: Docker Installation

If you prefer Docker:

### Prerequisites
- Docker installed
- Docker Compose installed

### Installation

```bash
# Build and run with Docker Compose
npm run docker:compose

# Or manually
npm run docker:build
npm run docker:run
```

Access at: `http://localhost:3000`

## Optional: Global Installation

To run from anywhere:

```bash
# Link globally
npm link

# Run from anywhere
leaflens-api
```

## Development Setup

For development work:

```bash
# Install with dev dependencies
npm install

# Start with auto-reload
npm run dev

# Run tests
npm test

# Verify setup
npm run verify
```

## Production Setup

For production deployment:

```bash
# Install production dependencies only
npm install --production

# Set environment
export NODE_ENV=production

# Start server
npm start
```

See `DEPLOYMENT.md` for detailed production deployment instructions.

## Updating

To update to a new version:

```bash
# Pull latest changes (if using Git)
git pull origin main

# Update dependencies
npm install

# Verify setup
npm run verify

# Restart server
npm run dev
```

## Uninstallation

To remove the project:

```bash
# Remove dependencies
rm -rf node_modules

# Remove generated files
rm -rf uploads

# Remove environment file
rm .env

# Remove the entire project (if desired)
cd ..
rm -rf leaflens-backend
```

## Next Steps

After successful installation:

1. **Read Documentation**
   - `README.md` - Overview and features
   - `QUICKSTART.md` - Quick start guide
   - `API_DOCUMENTATION.md` - API reference

2. **Test the API**
   - Run `npm test`
   - Try sample requests
   - Test with frontend

3. **Customize**
   - Add your ML model
   - Modify disease database
   - Add new endpoints

4. **Deploy**
   - See `DEPLOYMENT.md`
   - Choose hosting platform
   - Configure production settings

## Getting Help

If you encounter issues:

1. **Check Documentation**
   - Read all .md files
   - Check troubleshooting section

2. **Verify Setup**
   - Run `npm run verify`
   - Check console for errors

3. **Common Issues**
   - Port conflicts
   - Missing dependencies
   - Permission errors
   - CORS issues

4. **Ask for Help**
   - Open GitHub issue
   - Check existing issues
   - Provide error messages

## System Requirements

### Minimum
- Node.js v14.0.0
- 512 MB RAM
- 100 MB disk space

### Recommended
- Node.js v18.0.0 or higher
- 1 GB RAM
- 500 MB disk space (for uploads)

### Operating Systems
- ✅ Windows 10/11
- ✅ macOS 10.15+
- ✅ Linux (Ubuntu 18.04+, CentOS 7+)

## Performance Tips

1. **Use SSD**: Faster file operations
2. **Increase RAM**: Better for concurrent requests
3. **Use Node 18+**: Better performance
4. **Enable caching**: Reduce processing time
5. **Use production mode**: Optimized builds

## Security Notes

After installation:

1. **Change default settings** in production
2. **Set strong environment variables**
3. **Enable HTTPS** in production
4. **Configure firewall** rules
5. **Keep dependencies updated**

## Support

- **Documentation**: Read all .md files
- **Issues**: GitHub Issues
- **Email**: support@leaflens.com (if available)

---

**Installation complete! 🎉**

Run `npm run dev` to start developing!
