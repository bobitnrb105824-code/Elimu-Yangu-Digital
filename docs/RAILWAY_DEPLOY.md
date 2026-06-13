# 🚂 Railway Deployment Guide

## What is Railway?

Railway is a modern cloud platform for deploying web apps (like Heroku but better). It's perfect for Django apps with free tier available.

**✅ Free tier includes:**
- $5 free credit/month
- Custom domains
- Automatic HTTPS
- GitHub integration
- Environment variables

---

## 📝 Step-by-Step Deployment

### Prerequisites ✅

Before deploying, make sure you have:
- ✅ Supabase database setup (see SUPABASE_SETUP.md)
- ✅ GitHub account
- ✅ Your code pushed to GitHub

---

### Step 1: Push Code to GitHub

If not already on GitHub:

```cmd
cd c:\Users\RepairAccount\Downloads\elimu-yangu-main\elimu-yangu-main

# Initialize git (if not done)
git init

# Add files
git add .

# Commit
git commit -m "Initial commit - Elimu Yangu"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/elimu-yangu.git
git branch -M main
git push -u origin main
```

---

### Step 2: Create Railway Account

1. Go to: https://railway.app
2. Click **"Login"**
3. Sign up with **GitHub** (recommended)
4. Authorize Railway to access your repos

---

### Step 3: Create New Project

1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Choose your repository: `elimu-yangu`
4. Railway will detect Django automatically
5. Click **"Deploy Now"**

---

### Step 4: Add Environment Variables

This is **CRITICAL** - your app won't work without these!

1. Click on your deployment
2. Go to **"Variables"** tab
3. Click **"Add Variable"** and add these:

```env
SECRET_KEY=your-django-secret-key-here-make-it-long-and-random
DEBUG=False
ALLOWED_HOSTS=.railway.app

# Supabase Database
DB_NAME=postgres
DB_USER=postgres.xxxxxxxxxxxxx
DB_PASSWORD=your-supabase-password
DB_HOST=db.xxxxxxxxxxxxx.supabase.co
DB_PORT=5432

# OpenAI (for AI tutor)
OPENAI_API_KEY=sk-your-openai-key-here

# Africa's Talking (optional for now)
AFRICAS_TALKING_USERNAME=sandbox
AT_API_KEY=your-key-when-ready

# M-Pesa (optional for now)
MPESA_CONSUMER_KEY=your-key-when-ready
MPESA_CONSUMER_SECRET=your-secret-when-ready
MPESA_SHORTCODE=123456
MPESA_PASSKEY=your-passkey-when-ready
```

**Generate a secure SECRET_KEY:**
```python
# In Python shell locally
import secrets
print(secrets.token_urlsafe(50))
```

---

### Step 5: Trigger Redeploy

1. After adding variables, Railway will redeploy automatically
2. Or click **"Deploy"** button
3. Watch the build logs
4. Wait for **"Success"** message

---

### Step 6: Run Database Migrations

Railway should run migrations automatically via `Procfile`, but if needed:

1. Go to your project
2. Click **"Settings"**
3. Scroll to **"Deploy"**
4. In **"Custom Start Command"**, ensure it says:
   ```
   python manage.py migrate && gunicorn npk.wsgi:application
   ```

---

### Step 7: Create Superuser

You need to run this via Railway CLI:

#### Install Railway CLI:
```cmd
npm install -g @railway/cli
```

#### Login and Connect:
```cmd
railway login
railway link
```

#### Create Superuser:
```cmd
railway run python manage.py createsuperuser
```

Enter username, email, and password when prompted.

---

### Step 8: Get Your App URL

1. Go to **"Settings"** tab
2. Scroll to **"Domains"**
3. Click **"Generate Domain"**
4. You'll get: `https://your-app-name.railway.app`

---

### Step 9: Test Your Deployment

Visit your URLs:

- **Home:** https://your-app.railway.app/static/index.html
- **Admin:** https://your-app.railway.app/admin
- **API:** https://your-app.railway.app/api/v1/
- **AI Chat:** https://your-app.railway.app/static/ai-chat.html

---

## 🔧 Configuration Files

### Procfile (already created)
```
web: gunicorn npk.wsgi:application --bind 0.0.0.0:$PORT
release: python manage.py migrate
```

### requirements.txt (updated)
Make sure these are included:
```
Django>=4.0,<5.0
djangorestframework
django-cors-headers
psycopg2-binary
python-dotenv
whitenoise
gunicorn
```

---

## 🌐 Custom Domain (Optional)

### Add Your Own Domain:

1. Go to **Settings** → **Domains**
2. Click **"Custom Domain"**
3. Enter your domain: `elimu-yangu.com`
4. Add DNS records provided by Railway:
   ```
   Type: CNAME
   Name: www
   Value: your-app.railway.app
   ```
5. Wait for DNS propagation (~10 minutes)

---

## 📊 Monitoring

### View Logs:
1. Click **"Deployments"**
2. Click on latest deployment
3. View real-time logs
4. Check for errors

### Check Metrics:
1. Go to **"Metrics"** tab
2. See CPU, memory, network usage
3. Monitor response times

---

## 🚨 Troubleshooting

### Issue: "Application Error"
**Solution:**
1. Check logs for specific error
2. Verify all environment variables are set
3. Make sure Supabase credentials are correct
4. Check if `gunicorn` is in requirements.txt

### Issue: "502 Bad Gateway"
**Solution:**
1. Check if app is binding to `$PORT`
2. Verify Procfile start command
3. Check gunicorn is installed

### Issue: Static files not loading
**Solution:**
1. Make sure `whitenoise` is installed
2. Run: `railway run python manage.py collectstatic`
3. Or add to Procfile:
   ```
   release: python manage.py migrate && python manage.py collectstatic --noinput
   ```

### Issue: Database connection fails
**Solution:**
1. Verify Supabase credentials in Variables
2. Check if Supabase database is running
3. Test connection locally first

### Issue: "Module not found"
**Solution:**
1. Make sure all packages are in requirements.txt
2. Check for typos in package names
3. Push updated requirements.txt

---

## 🔄 Continuous Deployment

Railway automatically deploys when you push to GitHub!

### Update Your App:
```cmd
# Make changes locally
git add .
git commit -m "Updated feature X"
git push origin main

# Railway automatically deploys! 🚀
```

### Rollback if Needed:
1. Go to **"Deployments"**
2. Find previous successful deployment
3. Click **"Redeploy"**

---

## 💰 Cost Management

### Free Tier:
- **$5 credit/month** (renews monthly)
- ~500 hours of runtime
- Perfect for small projects

### Usage Monitoring:
1. Go to **"Usage"**
2. See credit consumption
3. Set up alerts

### Cost Optimization:
- Use Supabase for database (free)
- Optimize AI calls (use caching)
- Scale down during low traffic

---

## 🔐 Security Best Practices

### ✅ Production Checklist:

- [ ] `DEBUG=False` in production
- [ ] Strong `SECRET_KEY` set
- [ ] `ALLOWED_HOSTS` configured
- [ ] HTTPS enabled (automatic)
- [ ] Environment variables secured
- [ ] Database password is strong
- [ ] API keys not in code

### Update Django Settings:

Make sure your `npk/settings.py` has:

```python
# Security settings for production
if not DEBUG:
    SECURE_SSL_REDIRECT = True
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True
    SECURE_BROWSER_XSS_FILTER = True
    SECURE_CONTENT_TYPE_NOSNIFF = True
    
    # Add your Railway domain
    CSRF_TRUSTED_ORIGINS = [
        'https://your-app.railway.app',
        'https://your-custom-domain.com',
    ]
```

---

## 📈 Scaling

### Need More Resources?

Railway offers paid plans:

| Plan | Price | RAM | CPU |
|------|-------|-----|-----|
| Hobby | $5/mo | 512 MB | Shared |
| Developer | $20/mo | 8 GB | Shared |
| Team | Custom | Custom | Dedicated |

### Auto-Scaling:
- Railway scales automatically
- No manual configuration needed
- Pay for what you use

---

## 🎯 Post-Deployment Tasks

### 1. Update Frontend URLs

If using JavaScript frontend, update API URLs:

```javascript
// frontend/supabase.js or similar
const API_URL = 'https://your-app.railway.app/api/v1/';
```

### 2. Update CORS Settings

In `npk/settings.py`:

```python
CORS_ALLOWED_ORIGINS = [
    "https://your-app.railway.app",
    "https://your-custom-domain.com",
]
```

### 3. Test All Features

- [ ] Login/logout works
- [ ] AI chat responds
- [ ] Admin panel accessible
- [ ] Database queries work
- [ ] File uploads work

---

## 🔗 Useful Links

- **Railway Dashboard:** https://railway.app/dashboard
- **Documentation:** https://docs.railway.app
- **Status Page:** https://status.railway.app
- **Community:** https://discord.gg/railway

---

## ✅ Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Railway account created
- [ ] Project deployed
- [ ] Environment variables added
- [ ] Database migrations run
- [ ] Superuser created
- [ ] Custom domain added (optional)
- [ ] All features tested
- [ ] Monitoring set up
- [ ] Team notified

---

**🎉 Congratulations! Your app is live!**

Share your URL: `https://your-app.railway.app`

Next steps:
1. Configure M-Pesa for payments
2. Setup Africa's Talking for USSD
3. Add custom domain
4. Monitor usage and optimize
