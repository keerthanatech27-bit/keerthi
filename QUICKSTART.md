# Quick Start Guide

Get the LeafLens backend running in 5 minutes.

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure Environment

```bash
cp .env.example .env
```

The default configuration works out of the box. Edit `.env` if needed.

## Step 3: Start the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Or production mode:
```bash
npm start
```

You should see:
```
🌿 LeafLens API running on port 3000
📍 http://localhost:3000
```

## Step 4: Test the API

Open a new terminal and run:
```bash
node test-api.js
```

Or visit in your browser:
```
http://localhost:3000/api/health
```

## Step 5: Connect Frontend

Open `plant-disease-ai.html` in your browser. The frontend is already configured to connect to `http://localhost:3000`.

Make sure:
1. Backend is running on port 3000
2. Frontend can access localhost (CORS is enabled)

## Testing with Sample Images

You can test the API using cURL:

```bash
# Create a test image (or use your own)
curl -X POST http://localhost:3000/api/disease/analyze \
  -F "image=@path/to/your/leaf-image.jpg"
```

## Common Issues

### Port Already in Use
If port 3000 is busy, change it in `.env`:
```
PORT=3001
```

Then update the frontend API URL in `plant-disease-ai.html`:
```javascript
const response = await fetch('http://localhost:3001/api/disease/analyze', {
```

### CORS Errors
If you get CORS errors, ensure:
1. Backend is running
2. Frontend is accessing the correct URL
3. CORS is enabled in `server.js` (it is by default)

### File Upload Errors
Ensure:
- File is under 10MB
- File type is JPEG, PNG, or WEBP
- File field name is `image`

## Next Steps

1. **Integrate Real ML Model**: Replace mock predictions in `services/diseaseService.js`
2. **Add Database**: Store analysis history
3. **Deploy**: Deploy to Heroku, AWS, or your preferred platform
4. **Add Authentication**: Implement JWT or API keys
5. **Optimize**: Add caching, rate limiting, and monitoring

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/disease/analyze` - Analyze image
- `GET /api/disease/list` - List all diseases
- `GET /api/disease/:id` - Get disease details

See `API_DOCUMENTATION.md` for complete API reference.

## Project Structure

```
├── server.js              # Main server
├── routes/                # API routes
├── services/              # Business logic
├── data/                  # Disease database
├── uploads/               # Temp file storage
└── plant-disease-ai.html  # Frontend
```

## Need Help?

Check:
- `README.md` - Full documentation
- `API_DOCUMENTATION.md` - API reference
- Console logs for error messages

Happy coding! 🌿
