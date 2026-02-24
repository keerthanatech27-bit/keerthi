# LeafLens Backend Architecture

## Overview

LeafLens backend is a RESTful API built with Node.js and Express, designed to provide plant disease detection services through image analysis.

## Architecture Diagram

```
┌─────────────────┐
│   Frontend      │
│  (HTML/JS)      │
└────────┬────────┘
         │ HTTP/REST
         ▼
┌─────────────────────────────────────┐
│         Express Server              │
│  ┌──────────────────────────────┐  │
│  │      Middleware Layer        │  │
│  │  - CORS                      │  │
│  │  - Body Parser               │  │
│  │  - Logger                    │  │
│  │  - Error Handler             │  │
│  └──────────────────────────────┘  │
│  ┌──────────────────────────────┐  │
│  │      Routes Layer            │  │
│  │  - /api/disease              │  │
│  │  - /api/health               │  │
│  └──────────────────────────────┘  │
│  ┌──────────────────────────────┐  │
│  │    Services Layer            │  │
│  │  - Disease Service           │  │
│  │  - ML Prediction             │  │
│  └──────────────────────────────┘  │
│  ┌──────────────────────────────┐  │
│  │      Data Layer              │  │
│  │  - Disease Database          │  │
│  │  - File Storage              │  │
│  └──────────────────────────────┘  │
└─────────────────────────────────────┘
```

## Components

### 1. Server Layer (`server.js`)
- Express application initialization
- Middleware configuration
- Route mounting
- Error handling
- Server startup

**Responsibilities:**
- Configure CORS
- Set up body parsers
- Mount routes
- Handle global errors
- Start HTTP server

### 2. Routes Layer (`routes/`)

#### Disease Routes (`routes/disease.js`)
- `POST /api/disease/analyze` - Image analysis
- `GET /api/disease/list` - List diseases
- `GET /api/disease/:id` - Get disease details

#### Health Routes (`routes/health.js`)
- `GET /api/health` - Health check

**Responsibilities:**
- Define API endpoints
- Handle HTTP requests
- Validate input
- Call service layer
- Format responses

### 3. Services Layer (`services/`)

#### Disease Service (`services/diseaseService.js`)
- `predictDisease()` - ML prediction
- `getSupportedDiseases()` - List diseases
- `getDiseaseById()` - Get disease info
- `getDiseasesByPlant()` - Filter by plant
- `getDiseasesBySeverity()` - Filter by severity

**Responsibilities:**
- Business logic
- ML model inference
- Data processing
- Result formatting

### 4. Data Layer (`data/`)

#### Disease Database (`data/diseases.js`)
- Comprehensive disease information
- Symptoms, causes, treatments
- Prevention measures
- Severity levels

**Responsibilities:**
- Store disease data
- Provide data access
- Maintain data integrity

### 5. Middleware Layer (`middleware/`)

#### Logger (`middleware/logger.js`)
- Request logging
- Response time tracking
- Status code logging

#### Validator (`middleware/validator.js`)
- Image validation
- File type checking
- Size validation
- Parameter validation

**Responsibilities:**
- Request/response logging
- Input validation
- Error handling
- Security checks

## Data Flow

### Image Analysis Flow

```
1. Client uploads image
   ↓
2. Multer middleware processes file
   ↓
3. Validator checks file type/size
   ↓
4. Route handler receives request
   ↓
5. Disease service processes image
   ↓
6. ML model predicts disease
   ↓
7. Service formats response
   ↓
8. Route sends JSON response
   ↓
9. File cleanup (delete temp file)
```

## Technology Stack

### Core
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Multer** - File upload handling

### Utilities
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

### Development
- **Nodemon** - Auto-reload during development

## File Structure

```
leaflens-backend/
├── server.js                 # Main server file
├── package.json              # Dependencies
├── .env.example              # Environment template
├── .gitignore               # Git ignore rules
├── Dockerfile               # Docker configuration
├── docker-compose.yml       # Docker Compose config
│
├── routes/                  # API routes
│   ├── disease.js          # Disease endpoints
│   └── health.js           # Health check
│
├── services/               # Business logic
│   └── diseaseService.js  # Disease prediction
│
├── data/                   # Data storage
│   └── diseases.js        # Disease database
│
├── middleware/            # Middleware functions
│   ├── logger.js         # Request logging
│   └── validator.js      # Input validation
│
├── uploads/              # Temporary file storage
│
└── docs/                 # Documentation
    ├── README.md
    ├── API_DOCUMENTATION.md
    ├── QUICKSTART.md
    ├── DEPLOYMENT.md
    └── ARCHITECTURE.md
```

## Design Patterns

### 1. MVC Pattern (Modified)
- **Model**: Data layer (diseases.js)
- **View**: JSON responses
- **Controller**: Routes + Services

### 2. Service Layer Pattern
- Separates business logic from routes
- Reusable service methods
- Easier testing

### 3. Middleware Pattern
- Request/response processing
- Cross-cutting concerns
- Modular functionality

### 4. Repository Pattern (Simplified)
- Data access abstraction
- Disease database as repository

## Security Considerations

### Current Implementation
- File type validation
- File size limits
- CORS configuration
- Error message sanitization

### Production Recommendations
1. **Authentication**: JWT tokens
2. **Rate Limiting**: Prevent abuse
3. **Input Sanitization**: Prevent injection
4. **HTTPS**: Encrypt traffic
5. **File Scanning**: Malware detection
6. **API Keys**: Access control
7. **Logging**: Security monitoring

## Scalability

### Horizontal Scaling
- Stateless design
- Load balancer ready
- No session storage

### Vertical Scaling
- Efficient memory usage
- Async operations
- Stream processing for large files

### Optimization Opportunities
1. **Caching**: Redis for predictions
2. **CDN**: Static file delivery
3. **Database**: PostgreSQL/MongoDB
4. **Queue**: Bull/RabbitMQ for async processing
5. **Microservices**: Separate ML service

## ML Model Integration

### Current State
- Mock predictions
- Random disease selection
- Simulated confidence scores

### Production Integration

```javascript
// Example TensorFlow.js integration
const tf = require('@tensorflow/tfjs-node');

class DiseaseService {
  constructor() {
    this.model = null;
  }

  async loadModel() {
    this.model = await tf.loadLayersModel('file://./models/model.json');
  }

  async predictDisease(imagePath) {
    // Load and preprocess image
    const image = await this.loadImage(imagePath);
    const tensor = this.preprocessImage(image);
    
    // Run inference
    const prediction = this.model.predict(tensor);
    const results = await prediction.data();
    
    // Get top prediction
    const classIndex = results.indexOf(Math.max(...results));
    const confidence = results[classIndex] * 100;
    
    return {
      disease: this.classes[classIndex],
      confidence: confidence,
      // ... other fields
    };
  }
}
```

## Error Handling Strategy

### Error Types
1. **Validation Errors** (400)
   - Invalid file type
   - File too large
   - Missing parameters

2. **Not Found Errors** (404)
   - Disease not found
   - Endpoint not found

3. **Server Errors** (500)
   - ML model errors
   - File system errors
   - Unexpected errors

### Error Response Format
```json
{
  "success": false,
  "error": "Human-readable error message"
}
```

## Monitoring & Logging

### Current Logging
- Request/response logging
- Error logging to console

### Production Logging
```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

### Metrics to Track
- Request count
- Response times
- Error rates
- File upload sizes
- Prediction accuracy
- Server uptime

## Testing Strategy

### Unit Tests
- Service layer methods
- Utility functions
- Validators

### Integration Tests
- API endpoints
- File uploads
- Error handling

### Load Tests
- Concurrent requests
- Large file uploads
- Memory usage

## Future Enhancements

### Phase 1: Core Improvements
- [ ] Real ML model integration
- [ ] Database for history
- [ ] User authentication
- [ ] Rate limiting

### Phase 2: Features
- [ ] Batch processing
- [ ] Webhooks
- [ ] Email notifications
- [ ] PDF reports

### Phase 3: Advanced
- [ ] Real-time analysis
- [ ] Mobile app support
- [ ] Multi-language support
- [ ] Analytics dashboard

## Performance Benchmarks

### Target Metrics
- Response time: < 200ms (excluding ML)
- ML inference: < 2s
- File upload: < 5s for 10MB
- Concurrent users: 100+
- Uptime: 99.9%

## Conclusion

The LeafLens backend is designed with:
- **Modularity**: Easy to extend and maintain
- **Scalability**: Ready for growth
- **Security**: Best practices implemented
- **Performance**: Optimized for speed
- **Maintainability**: Clean code structure

The architecture supports both current needs and future enhancements while maintaining simplicity and clarity.
