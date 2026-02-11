# 🚀 Production Deployment Guide

Complete guide to deploy your supermarket app to production.

## 📋 Pre-Deployment Checklist

### Backend
- [ ] Set `NODE_ENV=production` in .env
- [ ] Generate strong `JWT_SECRET`
- [ ] Set up production database
- [ ] Get production Stripe keys
- [ ] Configure CORS for your domain
- [ ] Set up SSL certificate
- [ ] Configure environment variables
- [ ] Set up error logging (Sentry)
- [ ] Set up monitoring (New Relic, DataDog)

### Mobile
- [ ] Update API URL to production
- [ ] Set production Stripe publishable key
- [ ] Update app icons and splash screen
- [ ] Configure app name and bundle ID
- [ ] Set up push notification certificates
- [ ] Test on real devices
- [ ] Prepare app store assets

## 🌐 Backend Deployment

### Option 1: Heroku (Easiest)

```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create new app
heroku create your-supermarket-api

# Add PostgreSQL addon
heroku addons:create heroku-postgresql:hobby-dev

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_production_secret
heroku config:set STRIPE_SECRET_KEY=sk_live_your_key

# Deploy
git push heroku main

# Run database migrations
heroku run npm run seed

# Open app
heroku open
```

**Your API will be at:** `https://your-supermarket-api.herokuapp.com`

### Option 2: AWS EC2

1. **Launch EC2 Instance**
   - Choose Ubuntu Server
   - Select t2.micro (free tier)
   - Configure security groups (ports 22, 80, 443, 3000)

2. **Connect and Setup**
```bash
ssh -i your-key.pem ubuntu@your-ec2-ip

# Update system
sudo apt update
sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib

# Setup database
sudo -u postgres createuser --interactive
sudo -u postgres createdb supermarket_db

# Clone your repository
git clone your-repo-url
cd supermarket-app/backend

# Install dependencies
npm install

# Set up environment variables
nano .env
# (Add production values)

# Install PM2 for process management
sudo npm install -g pm2

# Start application
pm2 start server.js --name supermarket-api

# Configure PM2 to start on boot
pm2 startup
pm2 save
```

3. **Set Up Nginx**
```bash
sudo apt install nginx

# Create Nginx config
sudo nano /etc/nginx/sites-available/supermarket

# Add this configuration:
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

# Enable site
sudo ln -s /etc/nginx/sites-available/supermarket /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

4. **Set Up SSL with Let's Encrypt**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

### Option 3: DigitalOcean App Platform

1. Connect your GitHub repository
2. Select Node.js environment
3. Add PostgreSQL database
4. Set environment variables
5. Deploy automatically

**Cost:** Starting at $5/month

## 📱 Mobile App Deployment

### iOS App Store

1. **Prepare App**
```bash
cd mobile

# Update app.json
{
  "expo": {
    "name": "SuperMart",
    "ios": {
      "bundleIdentifier": "com.yourcompany.supermart",
      "buildNumber": "1"
    }
  }
}

# Build for iOS
expo build:ios
```

2. **App Store Connect**
   - Create app in App Store Connect
   - Upload screenshots (6.5" and 5.5" required)
   - Write app description
   - Set pricing (Free)
   - Submit for review

**Review Time:** 1-3 days typically

### Android Google Play

1. **Prepare App**
```bash
cd mobile

# Update app.json
{
  "expo": {
    "name": "SuperMart",
    "android": {
      "package": "com.yourcompany.supermart",
      "versionCode": 1
    }
  }
}

# Build for Android
expo build:android
```

2. **Google Play Console**
   - Create app in Google Play Console
   - Upload APK/AAB
   - Add screenshots
   - Write description
   - Set content rating
   - Submit for review

**Review Time:** Few hours to 2 days

## 🔐 Security Best Practices

### Backend
```env
# Use strong secrets
JWT_SECRET=generate_with_openssl_rand_base64_32

# Enable HTTPS only
NODE_ENV=production

# Set secure cookies
COOKIE_SECURE=true

# Rate limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
```

### Database
```bash
# Create database user with limited permissions
CREATE USER supermarket_app WITH PASSWORD 'strong_password';
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO supermarket_app;

# Enable SSL connections
ssl=on
```

### API Security
- Enable CORS for your domain only
- Use helmet.js for security headers
- Implement rate limiting
- Validate all inputs
- Sanitize user data
- Use prepared statements (prevent SQL injection)

## 📊 Monitoring & Logging

### Set Up Sentry (Error Tracking)
```bash
npm install @sentry/node

# In server.js
const Sentry = require("@sentry/node");
Sentry.init({ dsn: "your-sentry-dsn" });
```

### Set Up Winston (Logging)
```bash
npm install winston

# Create logger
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

## 💾 Database Backup

### Automated Backups
```bash
# Create backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump supermarket_db > backup_$DATE.sql
gzip backup_$DATE.sql

# Move to S3
aws s3 cp backup_$DATE.sql.gz s3://your-backup-bucket/

# Add to crontab (daily at 2 AM)
0 2 * * * /path/to/backup-script.sh
```

## 🔄 CI/CD Setup

### GitHub Actions
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "your-app-name"
          heroku_email: "your-email@example.com"
```

## 📈 Scaling Considerations

### Database
- Set up read replicas for heavy read operations
- Implement connection pooling
- Add database indexes for frequently queried fields
- Consider Redis for caching

### Application
- Use load balancer for multiple instances
- Implement horizontal scaling
- Use CDN for static assets
- Enable gzip compression

### File Storage
- Use S3 for product images
- Implement CDN (CloudFront)
- Compress images before upload

## 🧪 Production Testing

### Load Testing
```bash
# Install Apache Bench
sudo apt install apache2-utils

# Test API endpoint
ab -n 1000 -c 10 https://your-api.com/api/products
```

### Security Testing
```bash
# Install OWASP ZAP
# Run automated security scan
# Fix any vulnerabilities found
```

## 📱 Mobile App Updates

### Over-the-Air (OTA) Updates
```bash
# Install expo-updates
expo install expo-updates

# Publish update
expo publish

# Users get updates automatically
```

### New Version Release
```bash
# Increment version
# In app.json
"version": "1.1.0"

# Build new version
expo build:ios
expo build:android

# Submit to stores
```

## 💰 Cost Estimation

### Monthly Costs (Approximate)

**Backend Hosting:**
- Heroku Hobby: $7
- AWS EC2 t2.micro: $8-10
- DigitalOcean Droplet: $5-10

**Database:**
- Heroku Postgres: $9
- AWS RDS: $15-30
- DigitalOcean Managed DB: $15

**Other Services:**
- Stripe: 2.9% + $0.30 per transaction
- S3 Storage: $0.023 per GB
- CloudFront CDN: $0.085 per GB
- Push Notifications (Firebase): Free

**Total:** $40-80/month (for small to medium scale)

## 🎯 Launch Checklist

### Week Before Launch
- [ ] Test all features thoroughly
- [ ] Load test API
- [ ] Set up monitoring
- [ ] Configure backups
- [ ] Prepare marketing materials
- [ ] Set up support email
- [ ] Write privacy policy
- [ ] Write terms of service

### Launch Day
- [ ] Deploy backend to production
- [ ] Submit mobile apps to stores
- [ ] Monitor error rates
- [ ] Watch server metrics
- [ ] Respond to user feedback
- [ ] Fix critical bugs immediately

### Post-Launch
- [ ] Gather user feedback
- [ ] Monitor analytics
- [ ] Plan feature updates
- [ ] Optimize performance
- [ ] Scale as needed

## 🆘 Emergency Procedures

### API Down
1. Check server status
2. Review error logs
3. Check database connection
4. Restart application
5. Scale up if needed

### Database Issues
1. Check connection pool
2. Review slow queries
3. Add indexes if needed
4. Restore from backup if corrupted

### High Traffic
1. Enable caching
2. Scale horizontally
3. Add load balancer
4. Optimize slow queries

## 📞 Support

Post-deployment support checklist:
- Set up help desk (Zendesk, Intercom)
- Create FAQ page
- Monitor social media
- Respond within 24 hours
- Track common issues
- Release bug fixes quickly

---

**Good luck with your launch! 🚀🎉**
