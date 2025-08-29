const mongoose = require('mongoose');
require('dotenv').config();

console.log('🚀 MongoDB Setup Helper\n');

// Check if .env file exists and has MONGODB_URI
if (!process.env.MONGODB_URI) {
  console.log('❌ MONGODB_URI not found in .env file');
  console.log('\n📝 Please create a .env file with:');
  console.log('MONGODB_URI=your_mongodb_connection_string_here');
  console.log('\n💡 Quick MongoDB Atlas Setup:');
  console.log('1. Go to: https://www.mongodb.com/atlas');
  console.log('2. Create free account');
  console.log('3. Create free cluster');
  console.log('4. Get connection string');
  console.log('5. Update .env file');
  process.exit(1);
}

console.log('✅ MONGODB_URI found in .env file');
console.log('🔗 Attempting to connect to MongoDB...\n');

// Test connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('✅ Successfully connected to MongoDB!');
  console.log(`📍 Database: ${mongoose.connection.name}`);
  console.log(`🌐 Host: ${mongoose.connection.host}`);
  console.log(`🔌 Port: ${mongoose.connection.port}`);
  
  // Test basic operations
  console.log('\n🧪 Testing database operations...');
  
  try {
    // Test creating a collection
    const testCollection = mongoose.connection.collection('test');
    await testCollection.insertOne({ test: true, timestamp: new Date() });
    console.log('✅ Write operation successful');
    
    // Test reading
    const result = await testCollection.findOne({ test: true });
    console.log('✅ Read operation successful');
    
    // Clean up test data
    await testCollection.deleteOne({ test: true });
    console.log('✅ Delete operation successful');
    
    console.log('\n🎉 MongoDB is working perfectly!');
    console.log('\n📋 Next steps:');
    console.log('1. Run: node setup-with-dummy-data.js');
    console.log('2. Start server: npm run dev');
    console.log('3. Open: http://localhost:3000');
    
  } catch (error) {
    console.error('❌ Database operation test failed:', error.message);
  }
  
})
.catch(err => {
  console.error('❌ MongoDB connection failed:', err.message);
  console.log('\n🔍 Common issues and solutions:');
  
  if (err.message.includes('ECONNREFUSED')) {
    console.log('• MongoDB service is not running');
    console.log('• Install MongoDB: https://www.mongodb.com/try/download/community');
    console.log('• Or use MongoDB Atlas (cloud)');
  }
  
  if (err.message.includes('Authentication failed')) {
    console.log('• Check username/password in connection string');
    console.log('• Ensure database user has correct permissions');
  }
  
  if (err.message.includes('ENOTFOUND')) {
    console.log('• Check if the hostname is correct');
    console.log('• Verify network access settings in MongoDB Atlas');
  }
  
  console.log('\n💡 For MongoDB Atlas users:');
  console.log('• Check Network Access → Allow Access from Anywhere');
  console.log('• Verify Database Access → User has correct permissions');
  console.log('• Ensure connection string format is correct');
  
  console.log('\n📖 See MONGODB_SETUP.md for detailed instructions');
})
.finally(() => {
  mongoose.disconnect();
  console.log('\n🔌 Disconnected from MongoDB');
});
