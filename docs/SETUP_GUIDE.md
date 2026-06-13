# 🚀 Elimu Yangu - Complete Setup Guide

## 📋 Project Overview

**Elimu Yangu** is a learning platform for Nurturing Potential Kenya with:
- ✅ **AI Tutor Integration** (OpenAI + LangChain) - OIAI assistant
- ✅ Django REST API backend
- ✅ PostgreSQL database (Supabase ready)
- ✅ M-Pesa payments
- ✅ Africa's Talking USSD integration
- ✅ Student/Mentor/Parent dashboards

---

## 🎯 Step-by-Step Setup

### **STEP 1: Install Prerequisites**

#### Windows Installation:

1. **Install Python 3.10+**
   - Download from: https://www.python.org/downloads/
   - ✅ Check "Add Python to PATH" during installation
   - Verify: `python --version`

2. **Install PostgreSQL**
   - Download from: https://www.postgresql.org/download/windows/
   - During installation, set password: `postgres`
   - Verify: `psql --version`

3. **Install Git** (if not installed)
   - Download from: https://git-scm.com/download/win

---

### **STEP 2: Setup Local Database**

Open Command Prompt or PowerShell:

```cmd
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE elimu_db;

# Exit PostgreSQL
\q
```

---

### **STEP 3: Setup Python Environment**

Navigate to your project folder:

```cmd
cd c:\Users\RepairAccount\Downloads\elimu-yangu-main\elimu-yangu-main

# Create virtual environment
python -m venv venv

# Activate it
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Install additional package for static files
pip install whitenoise
```

---

### **STEP 4: Configure Environment Variables**

1. Open the `.env` file (already created)
2. **Update OPENAI_API_KEY** if you have one:
   ```
   OPENAI_API_KEY=sk-your-actual-openai-key-here
   ```
   
   **Don't have an OpenAI key?** Get one at: https://platform.openai.com/api-keys

---

### **STEP 5: Run Database Migrations**

```cmd
# Make sure virtual environment is activated
python manage.py makemigrations
python manage.py migrate

# Create superuser for admin panel
python manage.py createsuperuser
# Enter username, email, and password when prompted
```

---

### **STEP 6: Run the Development Server**

```cmd
python manage.py runserver
```

**🎉 Your app should now be running at:**
- **Main Site:** http://localhost:8000
- **Admin Panel:** http://localhost:8000/admin
- **API Docs:** http://localhost:8000/api/v1/

---

### **STEP 7: Access the Application**

Open your browser and visit:

1. **Frontend Pages:**
   - Home: http://localhost:8000/static/index.html
   - Login: http://localhost:8000/static/login.html
   - Student Dashboard: http://localhost:8000/static/student-dashboard.html
   - AI Chat: http://localhost:8000/static/ai-chat.html

2. **Admin Panel:**
   - URL: http://localhost:8000/admin
   - Login with superuser credentials you created

---

## 🔍 Checking AI Integration

Your project **ALREADY HAS AI** integrated! Here's what's included:

### AI Components Found:
1. **`ai_engine/oiai_service.py`** - Main AI tutor service
2. **`backend/ai_service.py`** - Alternative AI implementation
3. **OpenAI GPT-3.5-turbo** with LangChain
4. **AI Tutor Name:** OIAI (helps students with STEM, Math, English)

### Test AI Integration:
1. Make sure you added your OpenAI API key to `.env`
2. Visit: http://localhost:8000/static/ai-chat.html
3. Test the AI chat interface

---

## 📦 Next Step: Supabase Database Setup

### **What is Supabase?**
Supabase is a PostgreSQL database hosting service (free tier available).

### **Setup Instructions:**

1. **Create Supabase Account**
   - Visit: https://supabase.com
   - Click "Start your project"
   - Sign up (free)

2. **Create New Project**
   - Click "New Project"
   - Name: `elimu-yangu`
   - Database Password: (choose a strong password)
   - Region: Choose closest to Kenya
   - Click "Create new project" (takes ~2 minutes)

3. **Get Database Credentials**
   - Go to Project Settings → Database
   - Find these details:
     - Host
     - Database name (always `postgres`)
     - Port (always `5432`)
     - User (always `postgres.xxxxx`)
     - Password (the one you set)

4. **Update .env File**
   ```env
   DB_NAME=postgres
   DB_USER=postgres.xxxxxxxxxxxxx
   DB_PASSWORD=your-supabase-password
   DB_HOST=db.xxxxxxxxxxxxx.supabase.co
   DB_PORT=5432
   ```

5. **Run Migrations to Supabase**
   ```cmd
   python manage.py migrate
   python manage.py createsuperuser
   ```

---

## 🚂 Deploy to Railway

### **What is Railway?**
Railway is a deployment platform (like Heroku) with free tier.

### **Deployment Steps:**

1. **Create Railway Account**
   - Visit: https://railway.app
   - Sign up with GitHub

2. **Install Railway CLI** (Optional but recommended)
   ```cmd
   npm install -g @railway/cli
   ```

3. **Prepare for Deployment**
   
   Create `railway.json` in your project:
   ```json
   {
     "$schema": "https://railway.app/railway.schema.json",
     "build": {
       "builder": "NIXPACKS"
     },
     "deploy": {
       "startCommand": "python manage.py migrate && gunicorn npk.wsgi:application",
       "restartPolicyType": "ON_FAILURE",
       "restartPolicyMaxRetries": 10
     }
   }
   ```

4. **Install Gunicorn** (production server)
   ```cmd
   pip install gunicorn
   pip freeze > requirements.txt
   ```

5. **Create Procfile**
   ```
   web: gunicorn npk.wsgi:application --bind 0.0.0.0:$PORT
   release: python manage.py migrate
   ```

6. **Deploy via Railway Dashboard**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Railway auto-detects Django

7. **Add Environment Variables in Railway**
   - Go to your project → Variables
   - Add all variables from `.env`:
     - `SECRET_KEY`
     - `DEBUG=False`
     - `OPENAI_API_KEY`
     - `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`
     - `ALLOWED_HOSTS=.railway.app`

8. **Get Your App URL**
   - Railway provides: `https://your-app.railway.app`

---

## 📝 Quick Reference Commands

```cmd
# Activate virtual environment
venv\Scripts\activate

# Run development server
python manage.py runserver

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Create admin user
python manage.py createsuperuser

# Collect static files
python manage.py collectstatic

# Test AI service (Python shell)
python manage.py shell
>>> from ai_engine.oiai_service import oiai
>>> oiai.chat("What is 2 + 2?")
```

---

## 🐛 Troubleshooting

### Issue: `psycopg2` installation fails
**Solution:** Install Visual C++ Build Tools or use:
```cmd
pip install psycopg2-binary
```

### Issue: Port 8000 already in use
**Solution:** Use different port:
```cmd
python manage.py runserver 8080
```

### Issue: Static files not loading
**Solution:**
```cmd
python manage.py collectstatic
```

### Issue: AI not responding
**Solution:** 
1. Check if `OPENAI_API_KEY` is set in `.env`
2. Verify API key is valid
3. Check OpenAI account has credits

---

## 📚 Tech Stack Summary

- **Backend:** Django 4.x + Django REST Framework
- **Database:** PostgreSQL (Local → Supabase)
- **AI:** OpenAI GPT-3.5-turbo + LangChain
- **Frontend:** HTML/CSS/JavaScript
- **USSD:** Africa's Talking API
- **Payments:** M-Pesa Daraja API
- **Deployment:** Railway

---

## 🎓 Next Steps After Setup

1. ✅ Get app running on localhost
2. ✅ Test AI chat interface
3. ✅ Setup Supabase database
4. ✅ Deploy to Railway
5. 🔄 Configure M-Pesa payments
6. 🔄 Setup Africa's Talking USSD
7. 🔄 Add custom domain

---

## 📞 Need Help?

- Check logs: `python manage.py runserver` shows errors
- Django docs: https://docs.djangoproject.com
- Supabase docs: https://supabase.com/docs
- Railway docs: https://docs.railway.app

---

**Good luck! 🚀**
