# MongoDB Setup Guide

## 🚀 Quick Start with MongoDB Atlas (Recommended)

### Option 1: MongoDB Atlas (Cloud - Easiest)

1. **Go to MongoDB Atlas**: https://www.mongodb.com/atlas
2. **Create Free Account**: Sign up for a free account
3. **Create Cluster**: 
   - Choose "FREE" tier (M0)
   - Select your preferred cloud provider (AWS, Google Cloud, or Azure)
   - Choose a region close to you
   - Click "Create Cluster"
4. **Set Up Database Access**:
   - Go to "Database Access" → "Add New Database User"
   - Username: `dashboard_user`
   - Password: Create a strong password
   - Role: "Read and write to any database"
   - Click "Add User"
5. **Set Up Network Access**:
   - Go to "Network Access" → "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"
6. **Get Connection String**:
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
7. **Update .env file**:
   ```
   MONGODB_URI=mongodb+srv://dashboard_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/the_dashboard?retryWrites=true&w=majority
   ```

### Option 2: Local MongoDB Installation

1. **Download MongoDB Community Server**: https://www.mongodb.com/try/download/community
2. **Install MongoDB**:
   - Run the installer
   - Choose "Complete" installation
   - Install MongoDB Compass (GUI tool) if prompted
3. **Start MongoDB Service**:
   - Open Services (Win + R, type `services.msc`)
   - Find "MongoDB" service
   - Right-click → "Start"
   - Set "Startup Type" to "Automatic"
4. **Verify Installation**:
   - Open Command Prompt
   - Run: `mongod --version`
   - MongoDB should start on port 27017

### Option 3: Using Chocolatey (Windows Package Manager)

```powershell
# Install Chocolatey first if you don't have it
# Then run:
choco install mongodb
```

## 🔧 After MongoDB is Running

1. **Update your .env file** with the correct MongoDB URI
2. **Run the setup script**:
   ```bash
   node setup-with-dummy-data.js
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```

## 📊 What the Setup Script Creates

### 👑 Admin Users
- `admin@dashboard.com` / `admin123`
- `superadmin@dashboard.com` / `super123`

### 👤 Client Users
- `client@dashboard.com` / `client123`
- `business@dashboard.com` / `business123`
- `startup@dashboard.com` / `startup123`
- `enterprise@dashboard.com` / `enterprise123`

### 📅 Subscriptions
- **Basic Plan**: 1,000 messages/month, Facebook + WhatsApp
- **Professional Plan**: 5,000 messages/month, All platforms + Analytics
- **Enterprise Plan**: 20,000 messages/month, All platforms + Priority Support

### 🚀 Surge Packs
- **Weekend Boost**: 500 extra messages for 3 days
- **Holiday Special**: 1,000 extra messages for 7 days
- **Emergency Pack**: 2,000 extra messages for 1 day

### 💬 Message Usage
- Realistic usage data across Facebook, WhatsApp, and Instagram
- Monthly reset functionality
- Platform-specific limits and usage tracking

## 🧪 Testing the API

Once MongoDB is connected, test these endpoints:

```bash
# Health check
curl http://localhost:5000/api/health

# Database status
curl http://localhost:5000/api/db-status

# Register a new user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123","firstName":"Test","lastName":"User"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@dashboard.com","password":"admin123"}'
```

## 🚨 Troubleshooting

### "ECONNREFUSED" Error
- MongoDB service is not running
- Check if MongoDB is installed and started
- Verify the connection string in .env

### "Authentication Failed" Error
- Check username/password in connection string
- Ensure database user has correct permissions

### "Network Access" Error
- Add your IP address to MongoDB Atlas Network Access
- Or use "Allow Access from Anywhere" for development

## 🌐 Access Your Dashboard

1. **Start the development server**: `npm run dev`
2. **Open your browser**: http://localhost:3000
3. **Login with any of the created accounts**
4. **Explore the admin and client dashboards!**

## 📱 Dashboard Features

### Client Dashboard
- View subscription details and remaining time
- Monitor message usage across platforms
- Check surge pack status and limits
- Platform-specific usage analytics

### Admin Dashboard
- View all client information
- Monitor subscriptions and usage
- Manage users (CRUD operations)
- Analytics and reporting

---

**Need Help?** Check the console output for detailed error messages and follow the troubleshooting steps above.
