# 🚀 Quick Start Guide

Get your supermarket app up and running in minutes!

## ⚡ Express Setup (5 Minutes)

### Step 1: Install Prerequisites
```bash
# Install PostgreSQL (if not installed)
# macOS
brew install postgresql
brew services start postgresql

# Ubuntu/Debian
sudo apt-get install postgresql
sudo service postgresql start

# Windows
# Download from https://www.postgresql.org/download/windows/
```

### Step 2: Backend Setup
```bash
cd backend

# Install dependencies (takes 1-2 minutes)
npm install

# Create database
createdb supermarket_db

# Copy environment file
cp .env.example .env

# Edit .env file with your details
# Minimum required:
# - DB_PASSWORD (your PostgreSQL password)
# - JWT_SECRET (any random string)

# Seed database with sample products and test user
npm run seed

# Start backend server
npm run dev

# ✅ Backend running at http://localhost:3000
```

### Step 3: Mobile App Setup
```bash
cd mobile

# Install dependencies
npm install

# Update API URL
# Edit src/services/api.js
# Change: const API_URL = 'http://YOUR_IP:3000/api';

# For iOS Simulator use: 'http://localhost:3000/api'
# For Android Emulator use: 'http://10.0.2.2:3000/api'
# For Physical Device use: 'http://YOUR_LOCAL_IP:3000/api'

# Start Expo
npm start

# Scan QR code with Expo Go app (iOS/Android)
# OR press 'i' for iOS simulator
# OR press 'a' for Android emulator

# ✅ Mobile app running!
```

## 🧪 Test the App

### Login Credentials
```
Email: test@supermarket.com
Password: password123
```

### Test Credit Card
```
Card: 4242 4242 4242 4242
Expiry: 12/25 (any future date)
CVC: 123 (any 3 digits)
```

## 📱 Basic Usage Flow

1. **Login** with test credentials
2. **Browse Products** - See 12+ sample products
3. **Add to Cart** - Click "Add to Cart" on any product
4. **View Cart** - See cart icon in bottom navigation
5. **View Profile** - See your QR code and loyalty points
6. **Checkout** - Complete a test order

## 🎯 What You'll See

### Sample Data Includes:
- 12 products across 6 categories
- Test user with 1,000 loyalty points
- Bronze tier loyalty status
- Unique QR code for loyalty

### Features to Try:
- ✅ Search products
- ✅ Filter by category
- ✅ Add/remove from cart
- ✅ Update quantities
- ✅ View loyalty QR code
- ✅ Check order history

## 🔧 Common Issues

### "Database connection failed"
```bash
# Check PostgreSQL is running
sudo service postgresql status  # Linux
brew services list              # macOS

# Start if not running
sudo service postgresql start   # Linux
brew services start postgresql  # macOS
```

### "Cannot connect to backend" (Mobile)
```javascript
// Make sure API_URL matches your setup:

// iOS Simulator
const API_URL = 'http://localhost:3000/api';

// Android Emulator
const API_URL = 'http://10.0.2.2:3000/api';

// Physical Device (find your IP with `ipconfig` or `ifconfig`)
const API_URL = 'http://192.168.1.X:3000/api';
```

### "Port 3000 already in use"
```bash
# Change port in backend/.env
PORT=3001

# Then update mobile API URL to match
```

## 📊 Sample Products Included

After seeding, you'll have:
- 🍌 Fresh Bananas (10% off)
- 🍅 Organic Tomatoes
- 🍎 Green Apples (5% off)
- 🥛 Whole Milk
- 🧀 Cheddar Cheese
- 🍞 Whole Wheat Bread (15% off)
- 🥐 Chocolate Croissants
- 🍊 Orange Juice
- 💧 Bottled Water
- 🥔 Potato Chips (20% off)
- 🍗 Chicken Breast
- 🐟 Salmon Fillet

## 🎁 Loyalty System Demo

Test user starts with **1,000 points**:
- Make a purchase to earn more points
- 1 point earned per $10 spent
- Redeem 10 points for $1 discount
- Check QR code in Profile screen

## 💳 Payment Testing

Uses Stripe in TEST mode:
- No real charges are made
- Use test card: 4242 4242 4242 4242
- All transactions are simulated

## 📱 Mobile Features to Test

1. **Home Screen**
   - Browse products grid
   - Search functionality
   - Category filters
   - Scan barcode button

2. **Cart Screen**
   - View cart items
   - Update quantities
   - Remove items
   - See total and checkout button

3. **Profile Screen**
   - User information
   - Loyalty points balance
   - Tier status (Bronze/Silver/Gold/Platinum)
   - QR code display
   - Logout option

## 🚀 Next Steps

Once everything is working:

1. **Customize the App**
   - Add your own products
   - Change colors and branding
   - Update categories

2. **Add Stripe Keys**
   - Get real Stripe keys for production
   - Update backend .env with production keys
   - Set up webhook endpoints

3. **Deploy**
   - Deploy backend to Heroku/AWS/DigitalOcean
   - Build mobile app with `expo build`
   - Submit to App Store / Google Play

## 💡 Tips

- Keep backend running while testing mobile app
- Check backend terminal for API logs
- Use Chrome DevTools for debugging API calls
- Clear app data if login issues occur

## 🎓 Learning Resources

- Backend: Express.js, Sequelize, PostgreSQL
- Mobile: React Native, React Navigation
- Payment: Stripe documentation
- State Management: React Context API

## 🆘 Need Help?

1. Check the main README.md
2. Check backend/README.md
3. Check mobile/README.md
4. Review troubleshooting sections
5. Check console/terminal logs for errors

---

**You're all set! Start building your supermarket empire! 🛒🚀**
