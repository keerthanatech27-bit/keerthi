# Contributing to LeafLens Backend

Thank you for your interest in contributing! This guide will help you get started.

## Getting Started

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone https://github.com/your-username/leaflens-backend.git
   cd leaflens-backend
   ```
3. **Install dependencies**
   ```bash
   npm install
   ```
4. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### 1. Make Changes
- Write clean, readable code
- Follow existing code style
- Add comments for complex logic
- Keep functions small and focused

### 2. Test Your Changes
```bash
npm run dev
node test-api.js
```

### 3. Commit Changes
```bash
git add .
git commit -m "feat: add new feature"
```

### Commit Message Format
Follow conventional commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test additions/changes
- `chore:` Maintenance tasks

Examples:
```
feat: add disease filtering by severity
fix: resolve file upload validation issue
docs: update API documentation
```

### 4. Push Changes
```bash
git push origin feature/your-feature-name
```

### 5. Create Pull Request
- Go to GitHub
- Click "New Pull Request"
- Describe your changes
- Link related issues

## Code Style Guidelines

### JavaScript Style
```javascript
// Use const/let, not var
const apiUrl = 'http://localhost:3000';
let counter = 0;

// Use arrow functions
const processImage = (image) => {
  return image.resize(224, 224);
};

// Use async/await
async function analyzeImage(path) {
  const result = await model.predict(path);
  return result;
}

// Use template literals
const message = `Analysis complete: ${result.disease}`;

// Use destructuring
const { disease, confidence } = result;
```

### File Organization
```javascript
// 1. Imports
const express = require('express');
const service = require('./service');

// 2. Constants
const PORT = 3000;

// 3. Functions
function processData(data) {
  // ...
}

// 4. Exports
module.exports = { processData };
```

### Naming Conventions
- **Files**: kebab-case (`disease-service.js`)
- **Variables**: camelCase (`diseaseList`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_FILE_SIZE`)
- **Classes**: PascalCase (`DiseaseService`)
- **Functions**: camelCase (`predictDisease`)

## Adding New Features

### 1. New API Endpoint

**Step 1**: Add route
```javascript
// routes/disease.js
router.get('/search', async (req, res) => {
  try {
    const { query } = req.query;
    const results = await diseaseService.searchDiseases(query);
    res.json({ success: true, data: results });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});
```

**Step 2**: Add service method
```javascript
// services/diseaseService.js
searchDiseases(query) {
  return diseaseDatabase.filter(d => 
    d.name.toLowerCase().includes(query.toLowerCase())
  );
}
```

**Step 3**: Update documentation
```markdown
### Search Diseases
GET /api/disease/search?query=blight
```

### 2. New Disease Entry

Add to `data/diseases.js`:
```javascript
{
  id: 'unique-id',
  name: 'Disease Name',
  plant: 'Plant Species',
  status: 'diseased',
  severity: 'medium',
  description: '...',
  symptoms: [...],
  causes: [...],
  treatment: [...],
  prevention: [...],
  recommendation: '...'
}
```

### 3. New Middleware

Create `middleware/your-middleware.js`:
```javascript
const yourMiddleware = (req, res, next) => {
  // Your logic here
  next();
};

module.exports = yourMiddleware;
```

Add to `server.js`:
```javascript
const yourMiddleware = require('./middleware/your-middleware');
app.use(yourMiddleware);
```

## Testing

### Manual Testing
```bash
# Start server
npm run dev

# Test endpoints
curl http://localhost:3000/api/health
curl http://localhost:3000/api/disease/list
```

### Automated Testing
```bash
npm test
```

### Testing Checklist
- [ ] All endpoints return correct status codes
- [ ] Error handling works properly
- [ ] File uploads validate correctly
- [ ] Response format is consistent
- [ ] No console errors
- [ ] Documentation is updated

## Documentation

### Update README.md
- Add new features to feature list
- Update installation steps if needed
- Add new dependencies

### Update API_DOCUMENTATION.md
- Document new endpoints
- Include request/response examples
- Add error codes

### Add Code Comments
```javascript
/**
 * Predict disease from image
 * @param {string} imagePath - Path to uploaded image
 * @returns {Promise<Object>} Prediction result
 */
async predictDisease(imagePath) {
  // Implementation
}
```

## Common Tasks

### Adding a New Dependency
```bash
npm install package-name
```

Update `package.json` and document why it's needed.

### Updating Environment Variables
1. Add to `.env.example`
2. Document in README.md
3. Update DEPLOYMENT.md if needed

### Database Changes
1. Update `data/diseases.js`
2. Test with existing code
3. Update documentation

## Pull Request Checklist

Before submitting:
- [ ] Code follows style guidelines
- [ ] All tests pass
- [ ] Documentation is updated
- [ ] Commit messages are clear
- [ ] No console.log statements (use logger)
- [ ] No commented-out code
- [ ] No merge conflicts
- [ ] Branch is up to date with main

## Review Process

1. **Automated Checks**: CI/CD runs tests
2. **Code Review**: Maintainer reviews code
3. **Feedback**: Address review comments
4. **Approval**: Maintainer approves PR
5. **Merge**: PR is merged to main

## Getting Help

- **Issues**: Check existing issues on GitHub
- **Discussions**: Start a discussion for questions
- **Documentation**: Read all .md files
- **Code**: Look at existing implementations

## Areas for Contribution

### High Priority
- [ ] Real ML model integration
- [ ] Unit tests
- [ ] Rate limiting
- [ ] Authentication system

### Medium Priority
- [ ] Database integration
- [ ] Caching layer
- [ ] Batch processing
- [ ] Email notifications

### Low Priority
- [ ] Additional disease data
- [ ] UI improvements
- [ ] Performance optimizations
- [ ] Additional documentation

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn
- Follow project guidelines
- Report issues responsibly

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in documentation

## Questions?

Feel free to:
- Open an issue
- Start a discussion
- Contact maintainers

Thank you for contributing to LeafLens! 🌿
