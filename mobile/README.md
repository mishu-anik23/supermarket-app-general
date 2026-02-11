# Supermarket Mobile App

React Native mobile application for iOS and Android with complete e-commerce functionality, payment integration, and QR-based loyalty rewards.

## 🚀 Features

- **User Authentication**: Register and login with JWT
- **Product Browsing**: Search, filter by category, barcode scanning
- **Shopping Cart**: Add, update, remove items
- **Checkout & Payment**: Stripe integration for secure payments
- **QR Loyalty System**: Unique QR codes for in-store point redemption
- **Loyalty Tiers**: Bronze, Silver, Gold, Platinum rewards
- **Order Management**: View order history and track deliveries
- **Push Notifications**: Order updates and promotional offers

## 📋 Prerequisites

- Node.js (v14+)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (for Mac) or Android Studio (for Android development)
- Backend API running (see backend README)

## 🛠️ Installation

1. **Install dependencies**
```bash
cd mobile
npm install
```

2. **Configure API endpoint**

Edit `src/services/api.js`:
```javascript
const API_URL = 'http://YOUR_BACKEND_IP:3000/api';
// For iOS Simulator: http://localhost:3000/api
// For Android Emulator: http://10.0.2.2:3000/api
// For Physical Device: http://YOUR_LOCAL_IP:3000/api
```

3. **Set up Stripe (Optional for testing)**

If testing payments, add your Stripe publishable key in the payment screen.

## 🏃 Running the App

**Start Expo development server:**
```bash
npm start
```

**Run on iOS:**
```bash
npm run ios
```

**Run on Android:**
```bash
npm run android
```

**Run on Web:**
```bash
npm run web
```

## 📱 App Structure

```
mobile/
├── App.js                      # Main app entry with navigation
├── app.json                    # Expo configuration
├── package.json                # Dependencies
└── src/
    ├── context/
    │   ├── AuthContext.js      # Authentication state management
    │   └── CartContext.js      # Shopping cart state management
    ├── screens/
    │   ├── LoginScreen.js      # User login
    │   ├── RegisterScreen.js   # User registration
    │   ├── HomeScreen.js       # Product browsing
    │   ├── CartScreen.js       # Shopping cart
    │   └── ProfileScreen.js    # User profile & QR code
    └── services/
        └── api.js              # API service layer
```

## 🔐 Authentication Flow

1. User registers or logs in
2. JWT token received from backend
3. Token stored in AsyncStorage
4. Token automatically added to API requests
5. Auto-login on app restart if token valid

## 🛒 Shopping Flow

1. Browse products by category or search
2. Scan barcode for quick product lookup
3. Add items to cart
4. Review cart and update quantities
5. Proceed to checkout
6. Add delivery address
7. Choose payment method
8. Complete payment via Stripe
9. Earn loyalty points automatically

## 🎁 Loyalty System

### How It Works
- Each user gets a unique QR code
- Show QR code at checkout (in-store)
- Earn 1 point per $10 spent
- Redeem 10 points for $1 discount
- Automatic tier upgrades based on points

### Loyalty Tiers
- **Bronze**: 0-1,999 points
- **Silver**: 2,000-4,999 points
- **Gold**: 5,000-9,999 points
- **Platinum**: 10,000+ points

### Using Points
1. View points balance in Profile
2. During checkout, choose points to redeem
3. Discount automatically applied
4. Points deducted from balance

## 💳 Payment Integration

The app uses Stripe for payment processing:

1. User adds items to cart
2. Proceeds to checkout
3. Enters payment details
4. Payment processed via Stripe SDK
5. Order confirmed on successful payment

**Test Card:**
```
Card Number: 4242 4242 4242 4242
Expiry: Any future date
CVC: Any 3 digits
ZIP: Any 5 digits
```

## 📷 Barcode Scanner

1. Tap scanner icon on home screen
2. Point camera at product barcode
3. Product automatically added to cart
4. Quick and convenient shopping

## 🔔 Push Notifications

The app supports push notifications for:
- Order confirmations
- Delivery updates
- Promotional offers
- Loyalty rewards

## 🎨 Customization

### Colors
Edit the color scheme in each screen's StyleSheet:
```javascript
const styles = StyleSheet.create({
  primaryColor: '#4CAF50',  // Main brand color
  // ... other styles
});
```

### Logo & Images
Replace images in the `assets/` folder:
- `icon.png` - App icon
- `splash.png` - Splash screen
- `adaptive-icon.png` - Android adaptive icon

## 🧪 Testing

### Test Credentials
```
Email: test@supermarket.com
Password: password123
```

### Test Mode
The app connects to the backend in development mode. Ensure the backend is running before testing.

## 📦 Building for Production

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

## 🚀 Deployment

### App Store (iOS)
1. Build the app with Expo
2. Download .ipa file
3. Upload to App Store Connect
4. Submit for review

### Google Play (Android)
1. Build the app with Expo
2. Download .aab or .apk file
3. Upload to Google Play Console
4. Submit for review

## 🔧 Configuration

### Environment Variables
Create `.env` file:
```env
API_URL=https://your-backend-api.com/api
STRIPE_PUBLISHABLE_KEY=pk_test_your_key
```

### API Configuration
Update `src/services/api.js` with your backend URL.

## 🐛 Troubleshooting

**App won't connect to backend:**
- Ensure backend is running
- Check API_URL is correct
- For physical devices, use your computer's local IP
- Disable any VPN or firewall blocking connections

**QR Code not showing:**
- Ensure user is logged in
- Check backend is returning QR code data
- Verify QR code library is installed

**Payment failing:**
- Use Stripe test card numbers
- Ensure Stripe keys are configured
- Check backend webhook is set up

## 📚 Learn More

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Stripe React Native](https://stripe.com/docs/payments/accept-a-payment?platform=react-native)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

MIT License

## 👥 Support

For support, email support@supermarket.com or create an issue.
