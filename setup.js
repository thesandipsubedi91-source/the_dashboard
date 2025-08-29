const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('./server/models/User');
const Subscription = require('./server/models/Subscription');
const MessageUsage = require('./server/models/MessageUsage');
const SurgePack = require('./server/models/SurgePack');

async function setupDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/the_dashboard');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Subscription.deleteMany({});
    await MessageUsage.deleteMany({});
    await SurgePack.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 12);
    const adminUser = new User({
      email: 'admin@dashboard.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      isActive: true
    });
    await adminUser.save();
    console.log('Created admin user: admin@dashboard.com / admin123');

    // Create sample client user
    const clientPassword = await bcrypt.hash('client123', 12);
    const clientUser = new User({
      email: 'client@dashboard.com',
      password: clientPassword,
      firstName: 'John',
      lastName: 'Doe',
      role: 'client',
      isActive: true
    });
    await clientUser.save();
    console.log('Created client user: client@dashboard.com / client123');

    // Create sample subscription for client
    const subscription = new Subscription({
      userId: clientUser._id,
      tier: 'premium',
      planName: 'Premium Plan',
      startDate: new Date(),
      endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
      isActive: true,
      price: 99.99,
      features: {
        messageLimit: 1000,
        platformAccess: ['facebook', 'whatsapp', 'instagram'],
        prioritySupport: true,
        analytics: true
      }
    });
    await subscription.save();
    console.log('Created sample subscription');

    // Create sample message usage for current month
    const currentDate = new Date();
    const currentMonth = currentDate.getFullYear() + '-' + String(currentDate.getMonth() + 1).padStart(2, '0');
    const currentYear = currentDate.getFullYear();

    const messageUsage = new MessageUsage({
      userId: clientUser._id,
      month: currentMonth,
      year: currentYear,
      platformUsage: {
        facebook: { used: 150, limit: 1000 },
        whatsapp: { used: 200, limit: 1000 },
        instagram: { used: 100, limit: 1000 }
      },
      totalUsed: 450,
      totalLimit: 1000
    });
    await messageUsage.save();
    console.log('Created sample message usage');

    // Create sample surge pack
    const surgePack = new SurgePack({
      userId: clientUser._id,
      packName: 'Facebook Boost',
      packType: 'facebook',
      messageLimit: 500,
      startDate: new Date(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      isActive: true,
      price: 29.99,
      description: 'Additional Facebook messages for high-traffic periods'
    });
    await surgePack.save();
    console.log('Created sample surge pack');

    console.log('\n✅ Database setup completed successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('Admin: admin@dashboard.com / admin123');
    console.log('Client: client@dashboard.com / client123');
    console.log('\n🚀 You can now start the application with: npm run dev');

  } catch (error) {
    console.error('❌ Setup failed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

// Run setup if this file is executed directly
if (require.main === module) {
  setupDatabase();
}

module.exports = setupDatabase;
