# Deployment Guide

Deploy LeafLens backend to production.

## Option 1: Heroku

### Prerequisites
- Heroku account
- Heroku CLI installed

### Steps

1. **Login to Heroku**
```bash
heroku login
```

2. **Create Heroku App**
```bash
heroku create leaflens-api
```

3. **Set Environment Variables**
```bash
heroku config:set NODE_ENV=production
heroku config:set PORT=3000
```

4. **Deploy**
```bash
git add .
git commit -m "Deploy to Heroku"
git push heroku main
```

5. **Open App**
```bash
heroku open
```

### Heroku Configuration

Create `Procfile`:
```
web: node server.js
```

---

## Option 2: AWS EC2

### Prerequisites
- AWS account
- EC2 instance running Ubuntu/Amazon Linux

### Steps

1. **SSH into EC2**
```bash
ssh -i your-key.pem ec2-user@your-instance-ip
```

2. **Install Node.js**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

3. **Clone Repository**
```bash
git clone your-repo-url
cd leaflens-backend
```

4. **Install Dependencies**
```bash
npm install --production
```

5. **Set Environment Variables**
```bash
export NODE_ENV=production
export PORT=3000
```

6. **Install PM2 (Process Manager)**
```bash
sudo npm install -g pm2
```

7. **Start Application**
```bash
pm2 start server.js --name leaflens-api
pm2 save
pm2 startup
```

8. **Configure Nginx (Optional)**
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## Option 3: Docker

### Dockerfile

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 3000

CMD ["node", "server.js"]
```

### Docker Compose

Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - PORT=3000
    volumes:
      - ./uploads:/app/uploads
    restart: unless-stopped
```

### Build and Run
```bash
docker-compose up -d
```

---

## Option 4: Vercel (Serverless)

### Prerequisites
- Vercel account
- Vercel CLI installed

### Configuration

Create `vercel.json`:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "server.js"
    }
  ]
}
```

### Deploy
```bash
vercel --prod
```

---

## Environment Variables

Set these in production:

```bash
NODE_ENV=production
PORT=3000
CORS_ORIGIN=https://your-frontend-domain.com
MAX_FILE_SIZE=10485760
```

---

## Security Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Configure CORS for specific origins
- [ ] Add rate limiting
- [ ] Implement authentication
- [ ] Use HTTPS
- [ ] Set up monitoring
- [ ] Configure logging
- [ ] Add input validation
- [ ] Implement file scanning for malware
- [ ] Set up backups

---

## Performance Optimization

1. **Enable Compression**
```javascript
const compression = require('compression');
app.use(compression());
```

2. **Add Caching**
```javascript
const cache = require('memory-cache');
```

3. **Use CDN for Static Files**

4. **Optimize Images**
- Resize before processing
- Use WebP format
- Implement lazy loading

5. **Database Connection Pooling**
- If using database

---

## Monitoring

### PM2 Monitoring
```bash
pm2 monit
pm2 logs leaflens-api
```

### Health Check Endpoint
```
GET /api/health
```

### Logging
- Use Winston or Bunyan for production logging
- Send logs to CloudWatch, Datadog, or similar

---

## Scaling

### Horizontal Scaling
- Use load balancer (AWS ELB, Nginx)
- Deploy multiple instances
- Use Redis for session storage

### Vertical Scaling
- Increase EC2 instance size
- Optimize Node.js memory settings

---

## Backup Strategy

1. **Code**: Git repository
2. **Uploads**: S3 or similar cloud storage
3. **Database**: Automated backups
4. **Configuration**: Environment variables in secure vault

---

## Rollback Plan

1. Keep previous version tagged in Git
2. Use PM2 for quick restarts
3. Have database migration rollback scripts
4. Test rollback procedure regularly

---

## Support

For deployment issues:
1. Check logs: `pm2 logs` or `heroku logs --tail`
2. Verify environment variables
3. Test locally with production settings
4. Check firewall and security groups

---

## Cost Estimation

### Heroku
- Free tier: Limited hours
- Hobby: $7/month
- Standard: $25-50/month

### AWS EC2
- t2.micro (free tier): $0
- t2.small: ~$17/month
- t2.medium: ~$34/month

### Vercel
- Free tier: Generous limits
- Pro: $20/month

Choose based on:
- Traffic volume
- Processing requirements
- Budget
- Scaling needs
