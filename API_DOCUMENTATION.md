# LeafLens API Documentation

## Base URL
```
http://localhost:3000
```

## Authentication
Currently, no authentication is required. For production, consider implementing JWT or API keys.

---

## Endpoints

### 1. Root Endpoint

**GET** `/`

Returns API information and available endpoints.

**Response:**
```json
{
  "message": "LeafLens API",
  "version": "1.0.0",
  "endpoints": {
    "analyze": "POST /api/disease/analyze",
    "diseases": "GET /api/disease/list",
    "health": "GET /api/health"
  }
}
```

---

### 2. Health Check

**GET** `/api/health`

Check API health and server status.

**Response:**
```json
{
  "success": true,
  "status": "healthy",
  "timestamp": "2025-02-24T10:30:00.000Z",
  "uptime": 3600.5,
  "memory": {
    "used": "45 MB",
    "total": "128 MB"
  }
}
```

---

### 3. Analyze Plant Disease

**POST** `/api/disease/analyze`

Upload an image and get disease prediction.

**Request:**
- Content-Type: `multipart/form-data`
- Body parameter: `image` (file)

**Supported formats:** JPEG, JPG, PNG, WEBP  
**Max file size:** 10MB

**Example using cURL:**
```bash
curl -X POST http://localhost:3000/api/disease/analyze \
  -F "image=@/path/to/leaf.jpg"
```

**Example using JavaScript:**
```javascript
const formData = new FormData();
formData.append('image', fileInput.files[0]);

const response = await fetch('http://localhost:3000/api/disease/analyze', {
  method: 'POST',
  body: formData
});

const result = await response.json();
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "disease": "Early Blight",
    "plant": "Solanum lycopersicum · Tomato",
    "status": "diseased",
    "confidence": 94.2,
    "severity": "medium",
    "recommendation": "⚕️ Apply copper-based fungicide every 7–10 days...",
    "symptoms": [
      "Dark brown spots with concentric rings",
      "Yellowing around lesions",
      "Premature leaf drop"
    ],
    "causes": [
      "Alternaria solani fungus",
      "High humidity and warm temperatures"
    ],
    "treatment": [
      "Remove and destroy infected leaves",
      "Apply copper-based fungicide every 7-10 days"
    ],
    "prevention": [
      "Crop rotation (3-4 year cycle)",
      "Mulch to prevent soil splash"
    ],
    "timestamp": "2025-02-24T10:30:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "No image file provided"
}
```

**Error Response (400) - File too large:**
```json
{
  "success": false,
  "error": "File size exceeds 10MB limit"
}
```

**Error Response (400) - Invalid file type:**
```json
{
  "success": false,
  "error": "Invalid file type. Only JPEG, PNG, and WEBP are allowed."
}
```

---

### 4. List All Diseases

**GET** `/api/disease/list`

Get a list of all supported diseases.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "tomato-early-blight",
      "name": "Early Blight",
      "plant": "Solanum lycopersicum · Tomato",
      "severity": "medium",
      "description": "Dark concentric rings on older leaves..."
    },
    {
      "id": "tomato-late-blight",
      "name": "Late Blight",
      "plant": "Solanum lycopersicum · Tomato",
      "severity": "high",
      "description": "Caused by Phytophthora infestans..."
    }
  ]
}
```

---

### 5. Get Disease Details

**GET** `/api/disease/:id`

Get detailed information about a specific disease.

**Parameters:**
- `id` (path parameter): Disease ID (e.g., `tomato-early-blight`)

**Example:**
```
GET /api/disease/tomato-early-blight
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "tomato-early-blight",
    "name": "Early Blight",
    "plant": "Solanum lycopersicum · Tomato",
    "status": "diseased",
    "severity": "medium",
    "description": "Dark concentric rings on older leaves...",
    "symptoms": [...],
    "causes": [...],
    "treatment": [...],
    "prevention": [...],
    "recommendation": "..."
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": "Disease not found"
}
```

---

## Response Fields

### Disease Object

| Field | Type | Description |
|-------|------|-------------|
| `disease` / `name` | string | Disease name |
| `plant` | string | Affected plant species |
| `status` | string | `"diseased"` or `"healthy"` |
| `confidence` | number | Prediction confidence (0-100) |
| `severity` | string | `"low"`, `"medium"`, `"high"`, or `"none"` |
| `recommendation` | string | Treatment recommendation |
| `symptoms` | array | List of disease symptoms |
| `causes` | array | List of disease causes |
| `treatment` | array | Treatment steps |
| `prevention` | array | Prevention measures |
| `timestamp` | string | ISO 8601 timestamp |

---

## Error Handling

All errors follow this format:

```json
{
  "success": false,
  "error": "Error message description"
}
```

### Common HTTP Status Codes

- `200` - Success
- `400` - Bad Request (invalid input)
- `404` - Not Found
- `500` - Internal Server Error

---

## Rate Limiting

Currently, no rate limiting is implemented. For production:
- Consider implementing rate limiting (e.g., 100 requests/hour)
- Use packages like `express-rate-limit`

---

## CORS

CORS is enabled for all origins. For production:
- Restrict to specific domains
- Configure in `.env` file

---

## Future Enhancements

1. **Authentication**: JWT tokens or API keys
2. **Real ML Model**: Replace mock predictions with actual TensorFlow/PyTorch model
3. **Image Preprocessing**: Resize, normalize, augment images
4. **Caching**: Cache predictions for identical images
5. **Database**: Store analysis history
6. **Webhooks**: Notify on analysis completion
7. **Batch Processing**: Analyze multiple images
8. **User Accounts**: Track user history and preferences

---

## Testing

Run the test script:
```bash
node test-api.js
```

Or use cURL:
```bash
# Health check
curl http://localhost:3000/api/health

# List diseases
curl http://localhost:3000/api/disease/list

# Get disease details
curl http://localhost:3000/api/disease/tomato-early-blight

# Analyze image
curl -X POST http://localhost:3000/api/disease/analyze \
  -F "image=@leaf.jpg"
```

---

## Support

For issues or questions, please refer to the README.md file.
