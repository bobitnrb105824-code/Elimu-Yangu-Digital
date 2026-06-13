# 🗄️ Supabase Database Setup Guide

## What is Supabase?

Supabase is a cloud PostgreSQL database (like Firebase but with a real database). It's perfect for hosting your Django app's database in the cloud.

**✅ Free tier includes:**
- 500 MB database space
- Unlimited API requests
- Social OAuth providers
- Real-time subscriptions

---

## 📝 Step-by-Step Setup

### Step 1: Create Supabase Account

1. Go to: https://supabase.com
2. Click **"Start your project"**
3. Sign up with:
   - GitHub (recommended)
   - Or email

### Step 2: Create New Project

1. Click **"New Project"**
2. Fill in details:
   - **Name:** `elimu-yangu`
   - **Database Password:** Choose a strong password (save it!)
   - **Region:** Select **"Southeast Asia (Singapore)"** (closest to Kenya)
   - **Pricing Plan:** Free tier is fine
3. Click **"Create new project"**
4. Wait ~2 minutes for setup

### Step 3: Get Database Credentials

1. In your project dashboard, click **"Settings"** (gear icon)
2. Click **"Database"** in the left sidebar
3. Scroll to **"Connection string"**
4. You'll see:
   ```
   Host: db.xxxxxxxxxxxxx.supabase.co
   Database name: postgres
   Port: 5432
   User: postgres.xxxxxxxxxxxxx
   Password: [the password you set]
   ```

### Step 4: Update Your `.env` File

Open `.env` in your project and update:

```env
# Replace these values with your Supabase credentials
DB_NAME=postgres
DB_USER=postgres.xxxxxxxxxxxxx
DB_PASSWORD=your-actual-password-here
DB_HOST=db.xxxxxxxxxxxxx.supabase.co
DB_PORT=5432
```

**Example:**
```env
DB_NAME=postgres
DB_USER=postgres.abcdefghijklmnop
DB_PASSWORD=MySecurePass123!
DB_HOST=db.abcdefghijklmnop.supabase.co
DB_PORT=5432
```

### Step 5: Test Connection

```cmd
# Activate virtual environment
venv\Scripts\activate

# Test database connection
python manage.py migrate
```

If successful, you'll see:
```
Operations to perform:
  Apply all migrations: admin, auth, api, contenttypes, sessions
Running migrations:
  Applying contenttypes.0001_initial... OK
  Applying auth.0001_initial... OK
  ...
```

### Step 6: Create Admin User

```cmd
python manage.py createsuperuser
```

Enter:
- Username: `admin`
- Email: your email
- Password: (choose a strong password)

---

## 🔍 Verify in Supabase Dashboard

1. Go back to Supabase dashboard
2. Click **"Table Editor"** in left sidebar
3. You should see Django tables:
   - `api_user`
   - `api_studentprofile`
   - `api_subject`
   - `auth_group`
   - etc.

---

## 🔐 Security Best Practices

### ✅ DO:
- Use strong database passwords
- Keep `.env` file private (never commit to Git)
- Use environment variables for credentials
- Enable Row Level Security (RLS) in Supabase

### ❌ DON'T:
- Share database credentials
- Commit `.env` to Git
- Use weak passwords
- Expose credentials in code

---

## 🌐 Connection String Formats

Supabase provides different connection formats:

### 1. Django Format (What we use):
```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'postgres',
        'USER': 'postgres.xxxxx',
        'PASSWORD': 'your-password',
        'HOST': 'db.xxxxx.supabase.co',
        'PORT': '5432',
    }
}
```

### 2. Connection URI (Alternative):
```
postgresql://postgres.xxxxx:password@db.xxxxx.supabase.co:5432/postgres
```

### 3. Connection Pooler (For production):
```
Host: aws-0-us-west-1.pooler.supabase.com
Port: 6543
```

---

## 📊 Managing Your Database

### Via Supabase Dashboard:
1. **Table Editor:** View/edit data directly
2. **SQL Editor:** Run custom queries
3. **Database:** Connection settings
4. **API:** Auto-generated REST API

### Via Django:
```cmd
# Access Django shell
python manage.py shell

# Query database
from api.models import User
users = User.objects.all()
print(users)
```

### Via psql (Direct connection):
```cmd
psql "postgresql://postgres.xxxxx:password@db.xxxxx.supabase.co:5432/postgres"
```

---

## 🚨 Troubleshooting

### Issue: "Connection refused"
**Solution:** Check if:
1. Database password is correct
2. Host URL is correct
3. Port 5432 is not blocked by firewall

### Issue: "SSL connection required"
**Solution:** Add to settings.py:
```python
DATABASES = {
    'default': {
        # ... your settings ...
        'OPTIONS': {
            'sslmode': 'require',
        },
    }
}
```

### Issue: "Too many connections"
**Solution:** Use connection pooler:
1. In Supabase → Database → Connection Pooler
2. Use pooler host instead of direct host
3. Change port to `6543`

### Issue: "Authentication failed"
**Solution:**
1. Double-check password in `.env`
2. Verify user format: `postgres.xxxxx` (not just `postgres`)
3. Reset password in Supabase dashboard if needed

---

## 🔄 Migrating from Local to Supabase

If you already have local data:

### Step 1: Export Local Data
```cmd
python manage.py dumpdata > data.json
```

### Step 2: Switch to Supabase
Update `.env` with Supabase credentials

### Step 3: Run Migrations
```cmd
python manage.py migrate
```

### Step 4: Import Data
```cmd
python manage.py loaddata data.json
```

---

## 📈 Monitoring

### Check Database Size:
1. Supabase Dashboard → Settings → Usage
2. See storage used (500 MB limit on free tier)

### Query Performance:
1. SQL Editor → Query history
2. Check slow queries

### Backups:
1. Settings → Database → Backups
2. Free tier: Daily backups (7 days retention)
3. Pro tier: Point-in-time recovery

---

## 💰 Pricing

| Plan | Price | Database Size | Bandwidth |
|------|-------|---------------|-----------|
| Free | $0 | 500 MB | 5 GB |
| Pro | $25/mo | 8 GB | 250 GB |
| Team | $599/mo | Unlimited | 1 TB |

**Free tier is perfect for:**
- Development
- Small projects
- Learning
- MVP testing

---

## 🔗 Useful Links

- **Supabase Dashboard:** https://app.supabase.com
- **Documentation:** https://supabase.com/docs
- **API Docs:** https://supabase.com/docs/guides/api
- **Support:** https://github.com/supabase/supabase/discussions

---

## ✅ Checklist

- [ ] Created Supabase account
- [ ] Created new project
- [ ] Got database credentials
- [ ] Updated `.env` file
- [ ] Ran migrations successfully
- [ ] Created superuser
- [ ] Verified tables in Supabase dashboard
- [ ] Tested app functionality

---

**🎉 Done! Your app now uses cloud database!**

Next: Deploy to Railway for full cloud hosting.
