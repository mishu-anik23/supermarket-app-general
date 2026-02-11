# Supermarket App - Backend API

Complete REST API for a supermarket mobile application with payment integration, QR-based loyalty system, and order management.

## 🚀 Features

- **User Authentication**: JWT-based authentication with registration and login
- **Product Management**: Browse, search, and filter products with categories
- **Shopping Cart**: Add, update, and remove items from cart
- **Order Processing**: Complete order flow with payment integration
- **Stripe Payment**: Secure payment processing via Stripe
- **QR Loyalty System**: Unique QR codes for each user with points-based rewards
- **Loyalty Tiers**: Bronze, Silver, Gold, Platinum tiers based on points
- **Real-time Stock Management**: Automatic stock updates on orders
- **Transaction History**: Complete audit trail of all transactions

## 📋 Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- Stripe account for payment processing

## 🛠️ Installation

1. **Install dependencies**
```bash
npm install
```

2. **Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=supermarket_db
DB_USER=postgres
DB_PASSWORD=your_password

JWT_SECRET=your_super_secret_jwt_key
STRIPE_SECRET_KEY=sk_test_your_stripe_key
```

3. **Set up PostgreSQL database**
```bash
createdb supermarket_db
```

4. **Seed the database with sample data**
```bash
npm run seed
```

## 🏃 Running the Server

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/profile` - Update profile (Protected)
- `PUT /api/auth/fcm-token` - Update FCM token for notifications (Protected)

### Products
- `GET /api/products` - Get all products (with filters and pagination)
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/barcode/:barcode` - Get product by barcode
- `GET /api/products/categories` - Get all categories
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Cart
- `GET /api/cart` - Get user cart (Protected)
- `POST /api/cart` - Add item to cart (Protected)
- `PUT /api/cart/:id` - Update cart item (Protected)
- `DELETE /api/cart/:id` - Remove item from cart (Protected)
- `DELETE /api/cart` - Clear cart (Protected)

### Orders
- `POST /api/orders` - Create new order (Protected)
- `GET /api/orders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get order by ID (Protected)
- `PUT /api/orders/:id/cancel` - Cancel order (Protected)

## 🔐 Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## 💳 Payment Flow

1. User creates order with payment method 'card'
2. Backend creates Stripe PaymentIntent
3. Client receives `clientSecret`
4. Client confirms payment with Stripe SDK
5. Webhook updates order status
6. Loyalty points are awarded

## 🎁 Loyalty System

### How it Works
- **Points Earned**: 1 point per $10 spent (configurable)
- **Points Redemption**: 10 points = $1 discount (configurable)
- **QR Code**: Each user gets a unique QR code for in-store scanning
- **Tiers**:
  - Bronze: 0-1,999 points
  - Silver: 2,000-4,999 points
  - Gold: 5,000-9,999 points
  - Platinum: 10,000+ points

### QR Code Generation
Each user automatically gets a unique QR code containing:
```json
{
  "userId": "uuid",
  "timestamp": 1234567890,
  "hash": "unique_hash"
}
```

## 📊 Database Schema

### Users
- User authentication and profile
- Loyalty points and tier
- QR code hash
- FCM token for notifications

### Products
- Product details and pricing
- Stock management
- Categories and tags
- Discounts and ratings

### Orders
- Order details and status
- Shipping and billing addresses
- Payment information
- Points earned/used

### Transactions
- Payment tracking
- Loyalty point transactions
- Audit trail

## 🧪 Testing

**Test User Credentials** (after running seed):
```
Email: test@supermarket.com
Password: password123
```

## 🔧 Configuration

### Loyalty Points
Edit in `.env`:
```env
POINTS_PER_CURRENCY=10  # 1 point per $10
CURRENCY_PER_POINT=10   # 10 points = $1
```

### Stripe Webhooks
Set up webhook endpoint:
```
https://your-domain.com/api/webhooks/stripe
```

Events to listen for:
- `payment_intent.succeeded`
- `payment_intent.payment_failed`

## 🚀 Deployment

### Environment Variables (Production)
- Set `NODE_ENV=production`
- Use strong `JWT_SECRET`
- Use production Stripe keys
- Set proper CORS origins
- Enable SSL/TLS

### Database Migration
```bash
npm run migrate
```

## 📝 Sample API Calls

### Register User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "phone": "+1234567890",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

### Get Products
```bash
curl http://localhost:3000/api/products?category=Fruits&page=1&limit=10
```

### Create Order
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "shippingAddress": {
      "fullName": "John Doe",
      "phone": "+1234567890",
      "addressLine1": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001"
    },
    "paymentMethod": "card",
    "usePoints": 100
  }'
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

MIT License

## 👥 Support

For support, email support@supermarket.com or create an issue in the repository.
