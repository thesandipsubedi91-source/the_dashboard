const readline = require('readline');
const fs = require('fs');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🚀 MongoDB Atlas Setup Guide');
console.log('=============================\n');

console.log('📋 Follow these steps to get MongoDB running in 5 minutes:\n');

console.log('1️⃣  Go to MongoDB Atlas: https://www.mongodb.com/atlas');
console.log('2️⃣  Click "Try Free" and create an account\n');

console.log('3️⃣  Create a FREE cluster:');
console.log('   • Choose "FREE" tier (M0)');
console.log('   • Select any cloud provider');
console.log('   • Choose region close to you');
console.log('   • Click "Create Cluster"\n');

console.log('4️⃣  Set up Database Access:');
console.log('   • Go to "Database Access" (left sidebar)');
console.log('   • Click "Add New Database User"');
console.log('   • Username: dashboard_user');
console.log('   • Password: Create a strong password');
console.log('   • Role: "Read and write to any database"');
console.log('   • Click "Add User"\n');

console.log('5️⃣  Set up Network Access:');
console.log('   • Go to "Network Access" (left sidebar)');
console.log('   • Click "Add IP Address"');
console.log('   • Click "Allow Access from Anywhere"');
console.log('   • Click "Confirm"\n');

console.log('6️⃣  Get your connection string:');
console.log('   • Go to "Database" (left sidebar)');
console.log('   • Click "Connect"');
console.log('   • Choose "Connect your application"');
console.log('   • Copy the connection string\n');

console.log('7️⃣  Update your .env file with the connection string\n');

console.log('8️⃣  Test the connection:');
console.log('   node quick-mongodb-setup.js\n');

console.log('9️⃣  Setup dummy data:');
console.log('   node setup-with-dummy-data.js\n');

console.log('🔟  Start your dashboard:');
console.log('   npm run dev\n');

console.log('📱 Access your dashboard at: http://localhost:3000');
console.log('🔑 Login with: admin@dashboard.com / admin123\n');

console.log('💡 Need help? Check MONGODB_SETUP.md for detailed instructions\n');

// Check if .env file exists
if (fs.existsSync('.env')) {
  console.log('✅ .env file found');
  
  // Check if MONGODB_URI is set
  const envContent = fs.readFileSync('.env', 'utf8');
  if (envContent.includes('MONGODB_URI=')) {
    console.log('✅ MONGODB_URI found in .env');
    
    rl.question('Would you like to test the MongoDB connection now? (y/n): ', (answer) => {
      if (answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes') {
        console.log('\n🧪 Testing MongoDB connection...\n');
        rl.close();
        
        // Run the quick setup script
        const { spawn } = require('child_process');
        const testProcess = spawn('node', ['quick-mongodb-setup.js'], { stdio: 'inherit' });
        
        testProcess.on('close', (code) => {
          if (code === 0) {
            console.log('\n🎉 MongoDB is working! You can now run:');
            console.log('   node setup-with-dummy-data.js');
          } else {
            console.log('\n❌ MongoDB connection failed. Please follow the setup steps above.');
          }
        });
      } else {
        console.log('\n📝 Remember to update your .env file with the MongoDB connection string!');
        rl.close();
      }
    });
  } else {
    console.log('❌ MONGODB_URI not found in .env file');
    console.log('📝 Please add your MongoDB connection string to the .env file');
    rl.close();
  }
} else {
  console.log('❌ .env file not found');
  console.log('📝 Please create a .env file with your MongoDB connection string');
  rl.close();
}
