require('dotenv').config();
const { sequelize, User, Product, syncDatabase } = require('../models');

const sampleProducts = [
  // Fruits & Vegetables
  {
    name: 'Fresh Bananas',
    description: 'Premium quality yellow bananas, rich in potassium',
    price: 2.99,
    category: 'Fruits & Vegetables',
    subCategory: 'Fruits',
    stockQuantity: 150,
    sku: 'FV-BAN-001',
    barcode: '8901234567890',
    imageUrl: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400',
    unit: 'kg',
    brand: 'FreshMart',
    isFeatured: true,
    discount: 10
  },
  {
    name: 'Organic Tomatoes',
    description: 'Fresh organic tomatoes, locally sourced',
    price: 3.49,
    category: 'Fruits & Vegetables',
    subCategory: 'Vegetables',
    stockQuantity: 100,
    sku: 'FV-TOM-002',
    barcode: '8901234567891',
    imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400',
    unit: 'kg',
    brand: 'OrganicFarm'
  },
  {
    name: 'Green Apples',
    description: 'Crisp and fresh green apples',
    price: 4.99,
    category: 'Fruits & Vegetables',
    subCategory: 'Fruits',
    stockQuantity: 80,
    sku: 'FV-APP-003',
    barcode: '8901234567892',
    imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400',
    unit: 'kg',
    brand: 'FreshMart',
    discount: 5
  },

  // Dairy Products
  {
    name: 'Whole Milk',
    description: 'Fresh whole milk, 1 gallon',
    price: 4.29,
    category: 'Dairy',
    subCategory: 'Milk',
    stockQuantity: 200,
    sku: 'DA-MIL-001',
    barcode: '8901234567893',
    imageUrl: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400',
    unit: 'gallon',
    brand: 'Dairy Fresh',
    isFeatured: true
  },
  {
    name: 'Cheddar Cheese',
    description: 'Sharp cheddar cheese block',
    price: 6.99,
    category: 'Dairy',
    subCategory: 'Cheese',
    stockQuantity: 50,
    sku: 'DA-CHE-002',
    barcode: '8901234567894',
    imageUrl: 'https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=400',
    unit: 'lb',
    brand: 'Cheese Co'
  },

  // Bakery
  {
    name: 'Whole Wheat Bread',
    description: 'Fresh baked whole wheat bread',
    price: 3.99,
    category: 'Bakery',
    subCategory: 'Bread',
    stockQuantity: 75,
    sku: 'BA-BRE-001',
    barcode: '8901234567895',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
    unit: 'loaf',
    brand: 'Baker\'s Choice',
    discount: 15
  },
  {
    name: 'Chocolate Croissants',
    description: 'Buttery chocolate croissants, pack of 4',
    price: 5.99,
    category: 'Bakery',
    subCategory: 'Pastries',
    stockQuantity: 40,
    sku: 'BA-CRO-002',
    barcode: '8901234567896',
    imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400',
    unit: 'pack',
    brand: 'Baker\'s Choice',
    isFeatured: true
  },

  // Beverages
  {
    name: 'Orange Juice',
    description: 'Fresh squeezed orange juice, 1L',
    price: 5.49,
    category: 'Beverages',
    subCategory: 'Juices',
    stockQuantity: 120,
    sku: 'BV-JUI-001',
    barcode: '8901234567897',
    imageUrl: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
    unit: 'liter',
    brand: 'Fresh Squeeze'
  },
  {
    name: 'Bottled Water',
    description: 'Pure drinking water, pack of 12',
    price: 4.99,
    category: 'Beverages',
    subCategory: 'Water',
    stockQuantity: 300,
    sku: 'BV-WAT-002',
    barcode: '8901234567898',
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400',
    unit: 'pack',
    brand: 'Pure Life'
  },

  // Snacks
  {
    name: 'Potato Chips',
    description: 'Crispy salted potato chips',
    price: 2.99,
    category: 'Snacks',
    subCategory: 'Chips',
    stockQuantity: 150,
    sku: 'SN-CHI-001',
    barcode: '8901234567899',
    imageUrl: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400',
    unit: 'bag',
    brand: 'Crispy Snacks',
    discount: 20,
    isFeatured: true
  },

  // Meat & Seafood
  {
    name: 'Chicken Breast',
    description: 'Fresh boneless chicken breast',
    price: 7.99,
    category: 'Meat & Seafood',
    subCategory: 'Poultry',
    stockQuantity: 60,
    sku: 'MS-CHI-001',
    barcode: '8901234567900',
    imageUrl: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400',
    unit: 'lb',
    brand: 'Fresh Meats'
  },
  {
    name: 'Salmon Fillet',
    description: 'Premium Atlantic salmon fillet',
    price: 12.99,
    category: 'Meat & Seafood',
    subCategory: 'Seafood',
    stockQuantity: 40,
    sku: 'MS-SAL-002',
    barcode: '8901234567901',
    imageUrl: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=400',
    unit: 'lb',
    brand: 'Ocean Fresh',
    isFeatured: true
  }
];

const seedDatabase = async () => {
  try {
    console.log('Starting database seed...');

    // Sync database with force to reset
    console.log('Syncing database...');
    await syncDatabase(true);

    // Create sample products
    console.log('Creating sample products...');
    for (const productData of sampleProducts) {
      await Product.create(productData);
    }
    console.log(`✓ Created ${sampleProducts.length} products`);

    // Create a test user
    console.log('Creating test user...');
    const testUser = await User.create({
      email: 'test@supermarket.com',
      phone: '+1234567890',
      password: 'password123',
      firstName: 'Test',
      lastName: 'User',
      isVerified: true,
      loyaltyPoints: 1000
    });
    console.log('✓ Created test user:', testUser.email);

    console.log('\n╔════════════════════════════════════════════╗');
    console.log('║   ✓ Database seeded successfully!         ║');
    console.log('║                                            ║');
    console.log('║   Test User Credentials:                  ║');
    console.log('║   Email: test@supermarket.com             ║');
    console.log('║   Password: password123                   ║');
    console.log('╚════════════════════════════════════════════╝\n');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
