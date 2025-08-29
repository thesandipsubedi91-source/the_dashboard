# Supabase Setup Guide

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose your organization and enter project details
4. Wait for the project to be created

## 2. Get Your Project Credentials

1. In your Supabase dashboard, go to Settings > API
2. Copy your Project URL and anon/public key
3. Create a `.env` file in your `client` directory with:

```env
REACT_APP_SUPABASE_URL=your_project_url_here
REACT_APP_SUPABASE_ANON_KEY=your_anon_key_here
```

## 3. Create Database Tables

Run these SQL commands in your Supabase SQL editor:

### Users Table
```sql
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR UNIQUE NOT NULL,
  first_name VARCHAR,
  last_name VARCHAR,
  role VARCHAR DEFAULT 'client',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Clients Table
```sql
CREATE TABLE clients (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  company VARCHAR,
  phone VARCHAR,
  address TEXT,
  subscription_plan VARCHAR DEFAULT 'basic',
  status VARCHAR DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Messages Table
```sql
CREATE TABLE messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  platform VARCHAR NOT NULL,
  content TEXT NOT NULL,
  recipient VARCHAR NOT NULL,
  status VARCHAR DEFAULT 'pending',
  sent_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  delivered_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Subscriptions Table
```sql
CREATE TABLE subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  plan VARCHAR NOT NULL,
  status VARCHAR DEFAULT 'active',
  start_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  end_date TIMESTAMP WITH TIME ZONE,
  price DECIMAL(10,2),
  features JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Surge Packs Table
```sql
CREATE TABLE surge_packs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  duration_hours INTEGER NOT NULL,
  features JSONB,
  status VARCHAR DEFAULT 'inactive',
  activated_by UUID REFERENCES users(id),
  activated_at TIMESTAMP WITH TIME ZONE,
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Platforms Table
```sql
CREATE TABLE platforms (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR NOT NULL,
  icon VARCHAR,
  status VARCHAR DEFAULT 'active',
  webhook_url VARCHAR,
  api_key VARCHAR,
  rate_limit INTEGER DEFAULT 100,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Analytics Table
```sql
CREATE TABLE analytics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  date DATE NOT NULL,
  user_id UUID REFERENCES users(id),
  platform VARCHAR,
  message_count INTEGER DEFAULT 0,
  success_count INTEGER DEFAULT 0,
  failed_count INTEGER DEFAULT 0,
  revenue DECIMAL(10,2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 4. Set Up Row Level Security (RLS)

Enable RLS and create policies for each table:

```sql
-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE surge_packs ENABLE ROW LEVEL SECURITY;
ALTER TABLE platforms ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;

-- Example policies (customize based on your needs)
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view own messages" ON messages
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own messages" ON messages
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

## 5. Insert Sample Data

Add some sample data to test your dashboard:

```sql
-- Insert sample users
INSERT INTO users (email, first_name, last_name, role) VALUES
('admin@example.com', 'Admin', 'User', 'admin'),
('john@example.com', 'John', 'Doe', 'client'),
('jane@example.com', 'Jane', 'Smith', 'client');

-- Insert sample clients
INSERT INTO clients (user_id, company, phone, address) VALUES
((SELECT id FROM users WHERE email = 'john@example.com'), 'Tech Solutions Inc', '+1-555-0123', '123 Business St, City, State'),
((SELECT id FROM users WHERE email = 'jane@example.com'), 'StartupXYZ', '+1-555-0456', '456 Innovation Ave, City, State');

-- Insert sample platforms
INSERT INTO platforms (name, icon, status, webhook_url, api_key, rate_limit) VALUES
('WhatsApp', 'whatsapp', 'active', 'https://webhook.site/abc123', 'wa_123456789', 100),
('Telegram', 'telegram', 'active', 'https://webhook.site/def456', 'tg_987654321', 150),
('SMS', 'sms', 'active', 'https://webhook.site/ghi789', 'sms_456789123', 50),
('Email', 'email', 'inactive', 'https://webhook.site/jkl012', 'email_789123456', 200);
```

## 6. Test Your Connection

1. Start your React app: `npm start`
2. Check the browser console for any Supabase connection errors
3. Try logging in/registering to test the connection

## 7. Customize Table Names

If your table names are different, update the `TABLES` object in `client/src/config/supabase.ts`:

```typescript
export const TABLES = {
  USERS: 'your_users_table_name',
  CLIENTS: 'your_clients_table_name',
  // ... etc
} as const;
```

## 8. Update Components

Replace the mock data in your components with actual Supabase calls:

```typescript
// Instead of mock data:
const mockData = [...];

// Use Supabase:
const { data, error } = await supabaseHelpers.getClients();
if (error) throw error;
setClients(data);
```

## Troubleshooting

- **Connection errors**: Check your `.env` file and Supabase credentials
- **Table not found**: Verify table names and run the SQL commands
- **Permission denied**: Check RLS policies and user authentication
- **Data not loading**: Check browser console for error messages

## Next Steps

1. Implement authentication with Supabase Auth
2. Add real-time subscriptions for live updates
3. Set up webhooks for external integrations
4. Add more advanced analytics and reporting
5. Implement file uploads and storage
