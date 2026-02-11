const { sequelize } = require('../config/database');
const User = require('./User');
const Product = require('./Product');
const Order = require('./Order');
const OrderItem = require('./OrderItem');
const Transaction = require('./Transaction');
const Cart = require('./Cart');
const Address = require('./Address');

// Define relationships

// User relationships
User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
User.hasMany(Transaction, { foreignKey: 'userId', as: 'transactions' });
User.hasMany(Cart, { foreignKey: 'userId', as: 'cartItems' });
User.hasMany(Address, { foreignKey: 'userId', as: 'addresses' });

// Order relationships
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });
Order.hasMany(Transaction, { foreignKey: 'orderId', as: 'transactions' });

// OrderItem relationships
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });
OrderItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

// Product relationships
Product.hasMany(OrderItem, { foreignKey: 'productId', as: 'orderItems' });
Product.hasMany(Cart, { foreignKey: 'productId', as: 'cartItems' });

// Cart relationships
Cart.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Cart.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

// Transaction relationships
Transaction.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Transaction.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

// Address relationships
Address.belongsTo(User, { foreignKey: 'userId', as: 'user' });

const syncDatabase = async (force = false) => {
  try {
    await sequelize.sync({ force });
    console.log('✓ Database synchronized successfully');
  } catch (error) {
    console.error('✗ Database sync error:', error);
  }
};

module.exports = {
  sequelize,
  User,
  Product,
  Order,
  OrderItem,
  Transaction,
  Cart,
  Address,
  syncDatabase
};
