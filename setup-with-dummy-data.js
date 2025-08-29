const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const User = require('./server/models/User');
const Subscription = require('./server/models/Subscription');
const MessageUsage = require('./server/models/MessageUsage');
const SurgePack = require('./server/models/SurgePack');

// MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/the_dashboard', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    console.log('\n💡 To fix this:');
    console.log('   1. Install MongoDB locally: https://www.mongodb.com/try/download/community');
    console.log('   2. Or use MongoDB Atlas (cloud): https://www.mongodb.com/atlas');
    console.log('   3. Update your .env file with MONGODB_URI');
    process.exit(1);
  }
};

// Clear existing data
const clearData = async () => {
  try {
    await User.deleteMany({});
    await Subscription.deleteMany({});
    await MessageUsage.deleteMany({});
    await SurgePack.deleteMany({});
    console.log('🗑️  Cleared existing data');
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};

// Create admin users
const createAdminUsers = async () => {
  const adminUsers = [
    {
      email: 'admin@dashboard.com',
      password: 'admin123',
      firstName: 'John',
      lastName: 'Admin',
      role: 'admin',
      isActive: true
    },
    {
      email: 'superadmin@dashboard.com',
      password: 'super123',
      firstName: 'Sarah',
      lastName: 'SuperAdmin',
      role: 'admin',
      isActive: true
    }
  ];

  for (const adminData of adminUsers) {
    const admin = new User(adminData);
    await admin.save();
    console.log(`👑 Created admin: ${admin.email}`);
  }
};

// Create client users
const createClientUsers = async () => {
  const clientUsers = [
    {
      email: 'client@dashboard.com',
      password: 'client123',
      firstName: 'Alice',
      lastName: 'Client',
      role: 'client',
      isActive: true
    },
    {
      email: 'business@dashboard.com',
      password: 'business123',
      firstName: 'Bob',
      lastName: 'Business',
      role: 'client',
      isActive: true
    },
    {
      email: 'startup@dashboard.com',
      password: 'startup123',
      firstName: 'Charlie',
      lastName: 'Startup',
      role: 'client',
      isActive: true
    },
    {
      email: 'enterprise@dashboard.com',
      password: 'enterprise123',
      firstName: 'Diana',
      lastName: 'Enterprise',
      role: 'client',
      isActive: true
    }
  ];

  for (const clientData of clientUsers) {
    const client = new User(clientData);
    await client.save();
    console.log(`👤 Created client: ${client.email}`);
  }
};

// Create subscriptions
const createSubscriptions = async () => {
  const users = await User.find({ role: 'client' });
  
  const subscriptionTiers = [
    {
      tier: 'basic',
      planName: 'Basic Plan',
      duration: 30,
      price: 29.99,
      features: {
        messageLimit: 1000,
        platformAccess: ['facebook', 'whatsapp'],
        prioritySupport: false,
        analytics: false
      }
    },
    {
      tier: 'pro',
      planName: 'Professional Plan',
      duration: 30,
      price: 79.99,
      features: {
        messageLimit: 5000,
        platformAccess: ['facebook', 'whatsapp', 'instagram'],
        prioritySupport: true,
        analytics: true
      }
    },
    {
      tier: 'enterprise',
      planName: 'Enterprise Plan',
      duration: 30,
      price: 199.99,
      features: {
        messageLimit: 20000,
        platformAccess: ['facebook', 'whatsapp', 'instagram'],
        prioritySupport: true,
        analytics: true
      }
    }
  ];

  for (let i = 0; i < users.length; i++) {
    const user = users[i];
    const tier = subscriptionTiers[i % subscriptionTiers.length];
    
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + tier.duration);

    const subscription = new Subscription({
      userId: user._id,
      tier: tier.tier,
      planName: tier.planName,
      startDate,
      endDate,
      isActive: true,
      autoRenew: true,
      price: tier.price,
      currency: 'USD',
      features: tier.features
    });

    await subscription.save();
    console.log(`📅 Created ${tier.tier} subscription for ${user.email}`);
  }
};

// Create message usage
const createMessageUsage = async () => {
  const users = await User.find({ role: 'client' });
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1;
  const currentYear = currentDate.getFullYear();

  for (const user of users) {
    const subscription = await Subscription.findOne({ userId: user._id });
    if (!subscription) continue;

    const messageLimit = subscription.features.messageLimit;
    const usedMessages = Math.floor(Math.random() * (messageLimit * 0.8)); // Random usage up to 80%

    const platformUsage = {
      facebook: {
        used: Math.floor(usedMessages * 0.4),
        limit: Math.floor(messageLimit * 0.4)
      },
      whatsapp: {
        used: Math.floor(usedMessages * 0.4),
        limit: Math.floor(messageLimit * 0.4)
      },
      instagram: {
        used: Math.floor(usedMessages * 0.2),
        limit: Math.floor(messageLimit * 0.2)
      }
    };

    const messageUsage = new MessageUsage({
      userId: user._id,
      month: currentMonth,
      year: currentYear,
      platformUsage,
      totalUsed: usedMessages,
      totalLimit: messageLimit,
      isReset: false,
      lastResetDate: new Date()
    });

    await messageUsage.save();
    console.log(`💬 Created message usage for ${user.email}: ${usedMessages}/${messageLimit}`);
  }
};

// Create surge packs
const createSurgePacks = async () => {
  const users = await User.find({ role: 'client' });
  
  const surgePackTypes = [
    {
      packName: 'Weekend Boost',
      packType: 'weekend',
      messageLimit: 500,
      price: 19.99,
      duration: 3
    },
    {
      packName: 'Holiday Special',
      packType: 'holiday',
      messageLimit: 1000,
      price: 39.99,
      duration: 7
    },
    {
      packName: 'Emergency Pack',
      packType: 'emergency',
      messageLimit: 2000,
      price: 79.99,
      duration: 1
    }
  ];

  for (let i = 0; i < users.length; i++) {
    const user = users[i];
    const packType = surgePackTypes[i % surgePackTypes.length];
    
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + packType.duration);

    const surgePack = new SurgePack({
      userId: user._id,
      packName: packType.packName,
      packType: packType.packType,
      messageLimit: packType.messageLimit,
      usedMessages: Math.floor(Math.random() * (packType.messageLimit * 0.6)),
      startDate,
      endDate,
      isActive: true,
      price: packType.price,
      currency: 'USD',
      description: `${packType.packName} - Extra messages for special occasions`
    });

    await surgePack.save();
    console.log(`🚀 Created ${packType.packName} for ${user.email}`);
  }
};

// Main setup function
const setupDatabase = async () => {
  try {
    console.log('🚀 Starting database setup...\n');
    
    await connectDB();
    await clearData();
    
    console.log('\n👥 Creating users...');
    await createAdminUsers();
    await createClientUsers();
    
    console.log('\n📅 Creating subscriptions...');
    await createSubscriptions();
    
    console.log('\n💬 Creating message usage...');
    await createMessageUsage();
    
    console.log('\n🚀 Creating surge packs...');
    await createSurgePacks();
    
    console.log('\n✅ Database setup completed successfully!');
    console.log('\n🔑 Login Credentials:');
    console.log('   Admin: admin@dashboard.com / admin123');
    console.log('   Client: client@dashboard.com / client123');
    console.log('   Business: business@dashboard.com / business123');
    console.log('   Startup: startup@dashboard.com / startup123');
    console.log('   Enterprise: enterprise@dashboard.com / enterprise123');
    
    console.log('\n🌐 Access your dashboard at: http://localhost:3000');
    
  } catch (error) {
    console.error('❌ Setup failed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB');
    process.exit(0);
  }
};

// Run setup
setupDatabase();
