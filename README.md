# 🛒 Complete Supermarket Mobile App

A full-stack supermarket e-commerce application with React Native mobile app and Node.js/Express backend. Features include product management, shopping cart, secure payments via Stripe, QR-based loyalty rewards system, and real-time order tracking.

## 📁 Project Structure

```
supermarket-app/
├── backend/                    # Node.js/Express API
│   ├── config/                # Database and app configuration
│   ├── controllers/           # Business logic
│   ├── models/               # Database models (Sequelize ORM)
│   ├── routes/               # API routes
│   ├── middleware/           # Authentication & validation
│   ├── utils/                # Helper functions
│   ├── scripts/              # Database seeding scripts
│   ├── server.js             # Express server
│   └── package.json
│
└── mobile/                    # React Native mobile app
    ├── src/
    │   ├── context/          # React Context (Auth, Cart)
    │   ├── screens/          # App screens
    │   └── services/         # API services
    ├── App.js                # Main app component
    ├── app.json              # Expo configuration
    └── package.json
```

## ✨ Key Features

### Backend API
- ✅ RESTful API with Express.js
- ✅ PostgreSQL database with Sequelize ORM
- ✅ JWT authentication
- ✅ Stripe payment integration
- ✅ QR code generation for loyalty
- ✅ Points-based reward system
- ✅ Real-time stock management
- ✅ Order processing and tracking
- ✅ Transaction history

### Mobile App
- ✅ Cross-platform (iOS & Android)
- ✅ User authentication
- ✅ Product browsing with search & filters
- ✅ Barcode scanner
- ✅ Shopping cart management
- ✅ Secure checkout with Stripe
- ✅ QR code display for loyalty
- ✅ Order history
- ✅ Push notifications
- ✅ Loyalty tiers (Bronze/Silver/Gold/Platinum)

## 🚀 Quick Start

### Prerequisites
- Node.js v14+ installed
- PostgreSQL v12+ installed
- Expo CLI installed (`npm install -g expo-cli`)
- Stripe account (for payments)

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd supermarket-app
```

### 2. Set Up Backend

```bash
cd backend

# Install dependencies
npm install

# Create PostgreSQL database
createdb supermarket_db

# Configure environment
cp .env.example .env
# Edit .env with your configuration

# Seed database with sample data
npm run seed

# Start server
npm run dev
```

Backend will run on `http://localhost:3000`

### 3. Set Up Mobile App

```bash
cd mobile

# Install dependencies
npm install

# Update API URL in src/services/api.js
# Then start the app
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## 🔧 Configuration

### Backend (.env)
```env
PORT=3000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=supermarket_db
DB_USER=postgres
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=7d

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Loyalty System
POINTS_PER_CURRENCY=10
CURRENCY_PER_POINT=10
```

### Mobile App (src/services/api.js)
```javascript
const API_URL = 'http://localhost:3000/api';
// For iOS Simulator: http://localhost:3000/api
// For Android Emulator: http://10.0.2.2:3000/api
// For Physical Device: http://YOUR_LOCAL_IP:3000/api
```

## 📱 Testing

### Test User Account
After running the seed script, use these credentials:
```
Email: test@supermarket.com
Password: password123
Initial Points: 1000
```

### Test Credit Card (Stripe)
```
Card Number: 4242 4242 4242 4242
Expiry: Any future date
CVC: Any 3 digits
ZIP: Any 5 digits
```

## 🎯 Core Workflows

### User Registration & Login
1. Open mobile app
2. Tap "Sign Up" to create account
3. Fill in registration form
4. Receive unique QR code for loyalty
5. Login with credentials

### Shopping
1. Browse products by category
2. Use search to find items
3. Scan barcode for quick add
4. Add items to cart
5. Review cart and update quantities

### Checkout
1. Proceed to checkout from cart
2. Add/select delivery address
3. Choose to redeem loyalty points
4. Select payment method
5. Enter card details (Stripe)
6. Confirm order
7. Receive order confirmation
8. Earn loyalty points automatically

### Loyalty Points
1. View QR code in Profile screen
2. Show at checkout (in-store)
3. Earn 1 point per $10 spent
4. Redeem 10 points for $1 discount
5. Track tier progress
6. Automatic tier upgrades

## 💡 Loyalty System Details

### Point Earning
- **Online Orders**: Automatic points on order completion
- **In-Store**: Scan QR code at checkout

### Point Redemption
- During online checkout, choose points to use
- 10 points = $1 discount
- Minimum redemption: 10 points

### Loyalty Tiers
| Tier     | Points Required | Benefits |
|----------|----------------|----------|
| Bronze   | 0-1,999       | Standard rewards |
| Silver   | 2,000-4,999   | 5% bonus points |
| Gold     | 5,000-9,999   | 10% bonus points |
| Platinum | 10,000+       | 15% bonus points + exclusive deals |

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Secure payment processing via Stripe
- Input validation and sanitization
- Rate limiting on API endpoints
- CORS configuration
- Environment variable protection

## 📊 API Endpoints

### Authentication
```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me
PUT    /api/auth/profile
```

### Products
```
GET    /api/products
GET    /api/products/:id
GET    /api/products/barcode/:barcode
GET    /api/products/categories
```

### Cart
```
GET    /api/cart
POST   /api/cart
PUT    /api/cart/:id
DELETE /api/cart/:id
```

### Orders
```
POST   /api/orders
GET    /api/orders
GET    /api/orders/:id
PUT    /api/orders/:id/cancel
```

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **Authentication**: JWT
- **Payment**: Stripe
- **QR Codes**: qrcode library

### Mobile
- **Framework**: React Native
- **Navigation**: React Navigation
- **State Management**: React Context API
- **HTTP Client**: Axios
- **QR Display**: react-native-qrcode-svg
- **Barcode Scanner**: expo-barcode-scanner
- **Payment**: Stripe React Native SDK

## 📈 Future Enhancements

- [ ] Real-time order tracking with maps
- [ ] Product recommendations using AI
- [ ] Voice search
- [ ] Augmented Reality product preview
- [ ] Social sharing
- [ ] Wishlist functionality
- [ ] Product reviews and ratings
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Offline mode

## 🐛 Troubleshooting

### Backend Issues

**Database connection failed:**
```bash
# Check PostgreSQL is running
sudo service postgresql status

# Verify database exists
psql -l

# Create database if missing
createdb supermarket_db
```

**Port already in use:**
```bash
# Change PORT in .env file
PORT=3001
```

### Mobile Issues

**Cannot connect to backend:**
- Use correct IP address for physical devices
- Ensure backend is running
- Check firewall settings

**QR Code not displaying:**
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

**Build errors:**
```bash
# Clear cache
expo start -c
```

## 📚 Documentation

- [Backend API Documentation](./backend/README.md)
- [Mobile App Documentation](./mobile/README.md)
- [Stripe Integration Guide](https://stripe.com/docs)
- [React Native Docs](https://reactnative.dev/)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Development Team

Built as a demonstration project for a full-stack supermarket e-commerce system.

## 📞 Support

For questions or support:
- Email: support@supermarket.com
- Create an issue in the repository

## 🙏 Acknowledgments

- Stripe for payment processing
- Expo for React Native development tools
- PostgreSQL for reliable database
- All open-source contributors

---

**Happy Shopping! 🛒✨**
