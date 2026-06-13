# ⚡ Quick Start Guide - Elimu Yangu

## 🎯 Get Running in 5 Minutes

### Step 1: First Time Setup
```cmd
cd c:\Users\RepairAccount\Downloads\elimu-yangu-main\elimu-yangu-main
setup_first_time.bat
```

### Step 2: Create Admin User
```cmd
venv\Scripts\activate
python manage.py createsuperuser
```
Enter username, email, and password when prompted.

### Step 3: Start Server
```cmd
start_local.bat
```

### Step 4: Open Browser
- 🌐 **Main Site:** http://localhost:8000/static/index.html
- 🔐 **Admin:** http://localhost:8000/admin
- 🤖 **AI Chat:** http://localhost:8000/static/ai-chat.html

---

## ✅ AI Integration Status

Your project **ALREADY HAS AI** built-in!

### What's Included:
- ✅ OpenAI GPT-3.5-turbo integration
- ✅ LangChain framework
- ✅ OIAI tutor (helps with STEM, Math, English)
- ✅ AI chat interface at `/static/ai-chat.html`

### To Enable AI:
1. Get OpenAI API key: https://platform.openai.com/api-keys
2. Open `.env` file
3. Add: `OPENAI_API_KEY=sk-your-key-here`
4. Restart server

### Test AI:
```python
python manage.py shell

from ai_engine.oiai_service import oiai
result = oiai.chat("What is 5 + 3?")
print(result)
```

---

## 📦 Supabase Setup (Cloud Database)

### Quick Steps:
1. Go to https://supabase.com → Sign up (free)
2. Create new project → Name: `elimu-yangu`
3. Copy credentials from Settings → Database
4. Update `.env`:
```env
DB_NAME=postgres
DB_USER=postgres.xxxxx
DB_PASSWORD=your-password
DB_HOST=db.xxxxx.supabase.co
DB_PORT=5432
```
5. Run: `python manage.py migrate`

---

## 🚂 Railway Deployment (Cloud Hosting)

### Quick Steps:
1. Go to https://railway.app → Sign up with GitHub
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Add environment variables (copy from `.env`)
5. Deploy! 🚀

### Environment Variables to Add:
```
SECRET_KEY=your-secret-key
DEBUG=False
OPENAI_API_KEY=sk-your-key
DB_NAME=postgres
DB_USER=postgres.xxxxx
DB_PASSWORD=your-password
DB_HOST=db.xxxxx.supabase.co
DB_PORT=5432
ALLOWED_HOSTS=.railway.app
```

---

## 🔧 Common Commands

```cmd
# Activate virtual environment
venv\Scripts\activate

# Start server
python manage.py runserver

# Create admin user
python manage.py createsuperuser

# Run migrations
python manage.py migrate

# Test AI (Python shell)
python manage.py shell
```

---

## 📂 Project Structure

```
elimu-yangu/
├── 🤖 ai_engine/          # AI tutor service (OIAI)
├── 🔌 api/                # REST API endpoints
├── 🌐 frontend/           # HTML/CSS/JS files
├── 📱 ussd/               # Africa's Talking USSD
├── 💰 payments/           # M-Pesa integration
├── ⚙️  npk/               # Django settings
├── 📝 manage.py           # Django CLI
├── 🔒 .env                # Secret keys (DON'T COMMIT!)
└── 📚 SETUP_GUIDE.md      # Full documentation
```

---

## 🆘 Troubleshooting

### Server won't start?
1. Check if port 8000 is free
2. Try: `python manage.py runserver 8080`

### Database errors?
1. Make sure PostgreSQL is running
2. Check `.env` credentials
3. Run: `python manage.py migrate`

### AI not working?
1. Check `OPENAI_API_KEY` in `.env`
2. Verify API key at platform.openai.com
3. Check account has credits

### Static files not loading?
```cmd
python manage.py collectstatic
```

---

## 📞 URLs Reference

| Service | URL |
|---------|-----|
| Home | http://localhost:8000/static/index.html |
| Login | http://localhost:8000/static/login.html |
| Student Dashboard | http://localhost:8000/static/student-dashboard.html |
| AI Chat | http://localhost:8000/static/ai-chat.html |
| Admin Panel | http://localhost:8000/admin |
| API Root | http://localhost:8000/api/v1/ |

---

## 🎓 What's Next?

1. ✅ Get localhost running
2. ✅ Test AI chat
3. ✅ Setup Supabase
4. ✅ Deploy to Railway
5. 🔄 Configure M-Pesa
6. 🔄 Setup USSD codes
7. 🔄 Add custom domain

---

**Need detailed instructions? Check `SETUP_GUIDE.md`**

**Happy coding! 🚀**
