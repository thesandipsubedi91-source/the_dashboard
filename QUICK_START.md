# 🚀 Quick Start - Get MongoDB Running in 5 Minutes

## Option 1: MongoDB Atlas (Cloud - Easiest & Free)

### Step 1: Create MongoDB Atlas Account
1. **Go to**: https://www.mongodb.com/atlas
2. **Click**: "Try Free"
3. **Sign up** with your email

### Step 2: Create Free Cluster
1. **Choose**: "FREE" tier (M0)
2. **Select**: Any cloud provider (AWS, Google Cloud, or Azure)
3. **Choose**: Region close to you
4. **Click**: "Create Cluster" (takes 2-3 minutes)

### Step 3: Set Up Database Access
1. **Go to**: "Database Access" (left sidebar)
2. **Click**: "Add New Database User"
3. **Username**: `dashboard_user`
4. **Password**: Create a strong password (save this!)
5. **Role**: "Read and write to any database"
6. **Click**: "Add User"

### Step 4: Set Up Network Access
1. **Go to**: "Network Access" (left sidebar)
2. **Click**: "Add IP Address"
3. **Click**: "Allow Access from Anywhere" (for development)
4. **Click**: "Confirm"

### Step 5: Get Connection String
1. **Go to**: "Database" (left sidebar)
2. **Click**: "Connect"
3. **Choose**: "Connect your application"
4. **Copy**: The connection string

### Step 6: Update Your .env File
1. **Open**: `.env` file in your project
2. **Replace**: The MONGODB_URI line with:
   ```
   MONGODB_URI=mongodb+srv://dashboard_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/the_dashboard?retryWrites=true&w=majority
   ```
3. **Replace**: `YOUR_PASSWORD` with the password you created in Step 3

### Step 7: Test Connection
```bash
node quick-mongodb-setup.js
```

### Step 8: Setup Dummy Data
```bash
node setup-with-dummy-data.js
```

### Step 9: Start Dashboard
```bash
npm run dev
```

## Option 2: Local MongoDB (If you prefer local)

### Install MongoDB Community Server
1. **Download**: https://www.mongodb.com/try/download/community
2. **Run installer**: Choose "Complete" installation
3. **Start service**: 
   - Press `Win + R`, type `services.msc`
   - Find "MongoDB" service
   - Right-click → "Start"
   - Set "Startup Type" to "Automatic"

### Test Connection
```bash
node quick-mongodb-setup.js
```

## 🎯 What You'll Get

After setup, you'll have:

### 👑 Admin Users
- `admin@dashboard.com` / `admin123`
- `superadmin@dashboard.com` / `super123`

### 👤 Client Users  
- `client@dashboard.com` / `client123`
- `business@dashboard.com` / `business123`
- `startup@dashboard.com` / `startup123`
- `enterprise@dashboard.com` / `enterprise123`

### 📊 Sample Data
- **Subscriptions**: Basic, Professional, Enterprise plans
- **Message Usage**: Realistic data across Facebook, WhatsApp, Instagram
- **Surge Packs**: Weekend Boost, Holiday Special, Emergency Pack

## 🚨 Troubleshooting

### "ECONNREFUSED" Error
- MongoDB service not running
- Check if MongoDB is installed and started

### "Authentication Failed" Error  
- Check username/password in connection string
- Ensure database user has correct permissions

### "Network Access" Error
- Add your IP to MongoDB Atlas Network Access
- Or use "Allow Access from Anywhere" for development

## 🌐 Access Your Dashboard

1. **Start server**: `npm run dev`
2. **Open browser**: http://localhost:3000
3. **Login**: Use any of the created accounts above
4. **Explore**: Admin and Client dashboards!

---

**Need Help?** The error messages in the console will guide you to the exact issue.
