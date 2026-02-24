#!/usr/bin/env node

/**
 * Setup Verification Script
 * Checks if all required files and dependencies are in place
 */

const fs = require('fs');
const path = require('path');

console.log('🌿 LeafLens Backend - Setup Verification\n');

const checks = {
  passed: 0,
  failed: 0,
  warnings: 0
};

// Check functions
function checkFile(filePath, description) {
  if (fs.existsSync(filePath)) {
    console.log(`✓ ${description}`);
    checks.passed++;
    return true;
  } else {
    console.log(`✗ ${description} - MISSING`);
    checks.failed++;
    return false;
  }
}

function checkDirectory(dirPath, description) {
  if (fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()) {
    console.log(`✓ ${description}`);
    checks.passed++;
    return true;
  } else {
    console.log(`⚠ ${description} - NOT FOUND`);
    checks.warnings++;
    return false;
  }
}

// Core files
console.log('📄 Core Files:');
checkFile('server.js', 'Main server file');
checkFile('package.json', 'Package configuration');
checkFile('.env.example', 'Environment template');
checkFile('.gitignore', 'Git ignore file');
console.log('');

// Routes
console.log('🛣️  Routes:');
checkFile('routes/disease.js', 'Disease routes');
checkFile('routes/health.js', 'Health routes');
console.log('');

// Services
console.log('🔧 Services:');
checkFile('services/diseaseService.js', 'Disease service');
console.log('');

// Data
console.log('💾 Data:');
checkFile('data/diseases.js', 'Disease database');
console.log('');

// Middleware
console.log('🔌 Middleware:');
checkFile('middleware/logger.js', 'Logger middleware');
checkFile('middleware/validator.js', 'Validator middleware');
console.log('');

// Docker
console.log('🐳 Docker:');
checkFile('Dockerfile', 'Dockerfile');
checkFile('docker-compose.yml', 'Docker Compose config');
checkFile('.dockerignore', 'Docker ignore file');
console.log('');

// Documentation
console.log('📚 Documentation:');
checkFile('README.md', 'Main README');
checkFile('API_DOCUMENTATION.md', 'API documentation');
checkFile('QUICKSTART.md', 'Quick start guide');
checkFile('DEPLOYMENT.md', 'Deployment guide');
checkFile('ARCHITECTURE.md', 'Architecture documentation');
checkFile('CONTRIBUTING.md', 'Contributing guide');
checkFile('PROJECT_SUMMARY.md', 'Project summary');
console.log('');

// Directories
console.log('📁 Directories:');
checkDirectory('routes', 'Routes directory');
checkDirectory('services', 'Services directory');
checkDirectory('data', 'Data directory');
checkDirectory('middleware', 'Middleware directory');
console.log('');

// Check node_modules
console.log('📦 Dependencies:');
if (checkDirectory('node_modules', 'Node modules installed')) {
  console.log('   Run: npm install (if needed)');
} else {
  console.log('   ⚠ Run: npm install');
}
console.log('');

// Check .env
console.log('⚙️  Configuration:');
if (fs.existsSync('.env')) {
  console.log('✓ Environment file (.env) exists');
  checks.passed++;
} else {
  console.log('⚠ Environment file (.env) not found');
  console.log('   Run: cp .env.example .env');
  checks.warnings++;
}
console.log('');

// Check uploads directory
console.log('📤 Upload Directory:');
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads', { recursive: true });
  console.log('✓ Created uploads directory');
  checks.passed++;
} else {
  console.log('✓ Uploads directory exists');
  checks.passed++;
}
console.log('');

// Summary
console.log('═'.repeat(50));
console.log('📊 Summary:');
console.log(`   ✓ Passed: ${checks.passed}`);
console.log(`   ✗ Failed: ${checks.failed}`);
console.log(`   ⚠ Warnings: ${checks.warnings}`);
console.log('═'.repeat(50));
console.log('');

if (checks.failed > 0) {
  console.log('❌ Setup verification failed!');
  console.log('   Please ensure all required files are present.');
  process.exit(1);
} else if (checks.warnings > 0) {
  console.log('⚠️  Setup verification passed with warnings.');
  console.log('   Review warnings above and take action if needed.');
  console.log('');
  console.log('🚀 Next steps:');
  if (!fs.existsSync('node_modules')) {
    console.log('   1. Run: npm install');
  }
  if (!fs.existsSync('.env')) {
    console.log('   2. Run: cp .env.example .env');
  }
  console.log('   3. Run: npm run dev');
  console.log('   4. Visit: http://localhost:3000');
} else {
  console.log('✅ Setup verification passed!');
  console.log('');
  console.log('🚀 Ready to start:');
  console.log('   npm run dev');
  console.log('');
  console.log('📖 Documentation:');
  console.log('   - README.md - Main documentation');
  console.log('   - QUICKSTART.md - 5-minute setup');
  console.log('   - API_DOCUMENTATION.md - API reference');
}

console.log('');
