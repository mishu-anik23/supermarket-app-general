const { Order, OrderItem, Product, Cart, User, Transaction } = require('../models');
const { createPaymentIntent } = require('../utils/stripe');
const { calculateLoyaltyPoints, calculatePointsDiscount } = require('../utils/qrCode');
const { sequelize } = require('../config/database');

/**
 * @desc    Create new order
 * @route   POST /api/orders
 * @access  Private
 */
const createOrder = async (req, res) => {
  const t = await sequelize.transaction();

  try {
    const {
      shippingAddress,
      billingAddress,
      paymentMethod,
      deliveryDate,
      deliverySlot,
      usePoints = 0,
      customerNotes
    } = req.body;

    // Get cart items
    const cartItems = await Cart.findAll({
      where: { userId: req.user.id },
      include: [{
        model: Product,
        as: 'product'
      }],
      transaction: t
    });

    if (cartItems.length === 0) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }

    // Calculate totals
    let subtotal = 0;
    const orderItems = [];

    for (const item of cartItems) {
      const product = item.product;

      // Check stock
      if (product.stockQuantity < item.quantity) {
        await t.rollback();
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}`
        });
      }

      const itemPrice = product.price * (1 - product.discount / 100);
      const itemTotal = itemPrice * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        productId: product.id,
        productName: product.name,
        productImage: product.imageUrl,
        quantity: item.quantity,
        priceAtPurchase: product.price,
        discount: product.discount,
        total: itemTotal
      });

      // Update stock
      product.stockQuantity -= item.quantity;
      await product.save({ transaction: t });
    }

    // Get user for loyalty points
    const user = await User.findByPk(req.user.id, { transaction: t });

    // Calculate points discount
    let pointsDiscount = 0;
    let pointsUsed = 0;

    if (usePoints > 0) {
      if (user.loyaltyPoints < usePoints) {
        await t.rollback();
        return res.status(400).json({
          success: false,
          message: 'Insufficient loyalty points'
        });
      }

      pointsDiscount = calculatePointsDiscount(usePoints);
      pointsUsed = usePoints;
    }

    // Calculate final amounts
    const tax = subtotal * 0.05; // 5% tax
    const deliveryFee = subtotal >= 50 ? 0 : 5; // Free delivery over $50
    const discount = pointsDiscount;
    const total = subtotal + tax + deliveryFee - discount;

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create order
    const order = await Order.create({
      orderNumber,
      userId: req.user.id,
      subtotal,
      tax,
      discount,
      deliveryFee,
      total,
      paymentMethod,
      shippingAddress,
      billingAddress: billingAddress || shippingAddress,
      customerNotes,
      deliveryDate,
      deliverySlot,
      pointsUsed,
      status: 'pending',
      paymentStatus: 'pending'
    }, { transaction: t });

    // Create order items
    for (const item of orderItems) {
      await OrderItem.create({
        ...item,
        orderId: order.id
      }, { transaction: t });
    }

    // Handle payment
    let paymentIntent;
    if (paymentMethod === 'card') {
      paymentIntent = await createPaymentIntent({
        amount: total,
        currency: 'usd',
        metadata: {
          orderId: order.id,
          userId: req.user.id,
          orderNumber
        }
      });

      order.paymentGatewayId = paymentIntent.id;
      await order.save({ transaction: t });
    }

    // Update loyalty points
    if (pointsUsed > 0) {
      user.loyaltyPoints -= pointsUsed;
      
      await Transaction.create({
        userId: req.user.id,
        orderId: order.id,
        amount: discount,
        type: 'points_redemption',
        status: 'completed',
        pointsUsed
      }, { transaction: t });
    }

    // Calculate and award points for this purchase
    const pointsEarned = calculateLoyaltyPoints(total);
    user.loyaltyPoints += pointsEarned;
    user.updateLoyaltyTier();
    await user.save({ transaction: t });

    order.pointsEarned = pointsEarned;
    await order.save({ transaction: t });

    await Transaction.create({
      userId: req.user.id,
      orderId: order.id,
      amount: total,
      type: 'points_earned',
      status: 'completed',
      pointsEarned
    }, { transaction: t });

    // Clear cart
    await Cart.destroy({
      where: { userId: req.user.id },
      transaction: t
    });

    await t.commit();

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: {
        order: {
          id: order.id,
          orderNumber: order.orderNumber,
          total: order.total,
          status: order.status,
          pointsEarned,
          pointsUsed
        },
        payment: paymentIntent ? {
          clientSecret: paymentIntent.client_secret,
          paymentIntentId: paymentIntent.id
        } : null
      }
    });
  } catch (error) {
    await t.rollback();
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating order',
      error: error.message
    });
  }
};

/**
 * @desc    Get user orders
 * @route   GET /api/orders
 * @access  Private
 */
const getOrders = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const offset = (page - 1) * limit;

    const where = { userId: req.user.id };
    if (status) where.status = status;

    const { count, rows: orders } = await Order.findAndCountAll({
      where,
      include: [{
        model: OrderItem,
        as: 'items',
        include: [{
          model: Product,
          as: 'product',
          attributes: ['id', 'name', 'imageUrl']
        }]
      }],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      success: true,
      data: {
        orders,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(count / limit),
          totalItems: count
        }
      }
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching orders'
    });
  }
};

/**
 * @desc    Get order by ID
 * @route   GET /api/orders/:id
 * @access  Private
 */
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      },
      include: [{
        model: OrderItem,
        as: 'items',
        include: [{
          model: Product,
          as: 'product'
        }]
      }]
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.status(200).json({
      success: true,
      data: { order }
    });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching order'
    });
  }
};

/**
 * @desc    Cancel order
 * @route   PUT /api/orders/:id/cancel
 * @access  Private
 */
const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (!['pending', 'confirmed'].includes(order.status)) {
      return res.status(400).json({
        success: false,
        message: 'Order cannot be cancelled at this stage'
      });
    }

    order.status = 'cancelled';
    await order.save();

    // Restore stock and loyalty points if needed
    // This would be implemented based on your business logic

    res.status(200).json({
      success: true,
      message: 'Order cancelled successfully',
      data: { order }
    });
  } catch (error) {
    console.error('Cancel order error:', error);
    res.status(500).json({
      success: false,
      message: 'Error cancelling order'
    });
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  cancelOrder
};
