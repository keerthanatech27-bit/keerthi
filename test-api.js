// Simple API test script
const http = require('http');

console.log('Testing LeafLens API...\n');

// Test 1: Health Check
http.get('http://localhost:3000/api/health', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('✓ Health Check:');
    console.log(JSON.parse(data));
    console.log('');
  });
}).on('error', (err) => {
  console.log('✗ Health Check failed:', err.message);
});

// Test 2: List Diseases
http.get('http://localhost:3000/api/disease/list', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const result = JSON.parse(data);
    console.log('✓ Disease List:');
    console.log(`Found ${result.data.length} diseases`);
    console.log('Sample:', result.data[0]);
    console.log('');
  });
}).on('error', (err) => {
  console.log('✗ Disease List failed:', err.message);
});

// Test 3: Get Disease Details
http.get('http://localhost:3000/api/disease/tomato-early-blight', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const result = JSON.parse(data);
    console.log('✓ Disease Details:');
    console.log(result.data);
  });
}).on('error', (err) => {
  console.log('✗ Disease Details failed:', err.message);
});
