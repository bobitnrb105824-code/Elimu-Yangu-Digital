# 🎓 Elimu Yangu - Nurturing Potential Kenya Learning Platform

![Django](https://img.shields.io/badge/Django-4.0+-green.svg)
![Python](https://img.shields.io/badge/Python-3.10+-blue.svg)
![AI](https://img.shields.io/badge/AI-OpenAI-orange.svg)
![Database](https://img.shields.io/badge/Database-PostgreSQL-blue.svg)

A comprehensive e-learning platform for Kenyan students with AI-powered tutoring, USSD support, and mobile-first design.

---

## 🌟 Features

### ✅ Already Implemented:

- 🤖 **AI Tutor (OIAI)** - OpenAI-powered assistant for STEM, Math, and English
- 👥 **Multi-Role System** - Students, Mentors, Parents, and Admin dashboards
- 📱 **USSD Support** - Learn via feature phones (Africa's Talking integration)
- 💰 **M-Pesa Integration** - Mobile money payments
- 🎯 **Quiz System** - Interactive assessments with auto-grading
- 📊 **Progress Tracking** - Student performance analytics
- 🎥 **Video Lessons** - Multimedia learning content
- 📝 **REST API** - Full API for mobile apps
- 🌐 **Multi-Language** - Swahili and English support
- 📱 **Mobile-First Design** - Responsive interface

---

## 🚀 Quick Start

### Option 1: Automated Setup (Windows)

```cmd
cd c:\Users\RepairAccount\Downloads\elimu-yangu-main\elimu-yangu-main

# Run first-time setup
setup_first_time.bat

# Create admin user
venv\Scripts\activate
python manage.py createsuperuser

# Start server
start_local.bat
```

### Option 2: Manual Setup

1. **Install Python 3.10+**
2. **Create virtual environment:**
   ```cmd
   python -m venv venv
   venv\Scripts\activate
   ```
3. **Install dependencies:**
   ```cmd
   pip install -r requirements.txt
   ```
4. **Setup database:**
   ```cmd
   python manage.py migrate
   python manage.py createsuperuser
   ```
5. **Run server:**
   ```cmd
   python manage.py runserver
   ```

### Access the App:

- 🏠 **Home:** http://localhost:8000/static/index.html
- 🔐 **Admin:** http://localhost:8000/admin
- 🤖 **AI Chat:** http://localhost:8000/static/ai-chat.html
- 📱 **Student Dashboard:** http://localhost:8000/static/student-dashboard.html

---

## 🤖 AI Integration

### Your project includes AI tutor "OIAI":

**Features:**
- OpenAI GPT-3.5-turbo integration
- LangChain framework
- Context-aware conversations
- Encourages school retention
- Mobile-optimized responses

**Setup:**
1. Get API key: https://platform.openai.com/api-keys
2. Add to `.env`:
   ```env
   OPENAI_API_KEY=sk-your-key-here
   ```
3. Restart server

**Test AI:**
```python
python manage.py shell
>>> from ai_engine.oiai_service import oiai
>>> oiai.chat("What is photosynthesis?")
```

---

## 📚 Tech Stack

### Backend:
- **Framework:** Django 4.x
- **API:** Django REST Framework
- **Database:** PostgreSQL
- **AI:** OpenAI + LangChain
- **USSD:** Africa's Talking
- **Payments:** M-Pesa Daraja API

### Frontend:
- **Core:** HTML5, CSS3, JavaScript
- **UI:** Bootstrap 5
- **Real-time:** Fetch API
- **i18n:** Multi-language support

### Infrastructure:
- **Database:** Supabase (PostgreSQL cloud)
- **Hosting:** Railway
- **Static Files:** WhiteNoise
- **Server:** Gunicorn

---

## 📖 Documentation

| Guide | Description |
|-------|-------------|
| [QUICK_START.md](QUICK_START.md) | Get running in 5 minutes |
| [SETUP_GUIDE.md](SETUP_GUIDE.md) | Detailed setup instructions |
| [SUPABASE_SETUP.md](SUPABASE_SETUP.md) | Cloud database configuration |
| [RAILWAY_DEPLOY.md](RAILWAY_DEPLOY.md) | Production deployment guide |

---

## 🗄️ Database Setup

### Local Development (PostgreSQL):

```cmd
# Create database
createdb elimu_db

# Update .env
DB_NAME=elimu_db
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
```

### Production (Supabase):

1. Create account: https://supabase.com
2. Create project: `elimu-yangu`
3. Get credentials from Settings → Database
4. Update `.env` with Supabase details
5. Run migrations: `python manage.py migrate`

**See [SUPABASE_SETUP.md](SUPABASE_SETUP.md) for detailed instructions.**

---

## 🚂 Deployment

### Deploy to Railway:

1. Push code to GitHub
2. Connect Railway to GitHub
3. Add environment variables
4. Deploy automatically

**See [RAILWAY_DEPLOY.md](RAILWAY_DEPLOY.md) for step-by-step guide.**

### Required Environment Variables:

```env
SECRET_KEY=your-secret-key
DEBUG=False
ALLOWED_HOSTS=.railway.app
OPENAI_API_KEY=sk-your-key
DB_NAME=postgres
DB_USER=postgres.xxxxx
DB_PASSWORD=your-password
DB_HOST=db.xxxxx.supabase.co
DB_PORT=5432
```

---

## 🏗️ Project Structure

```
elimu-yangu/
├── 🤖 ai_engine/              # AI tutor service
│   └── oiai_service.py        # OpenAI integration
├── 🔌 api/                    # REST API
│   ├── models.py              # Database models
│   ├── views.py               # API endpoints
│   ├── serializers.py         # JSON serializers
│   └── urls.py                # API routes
├── 🌐 frontend/               # Static files
│   ├── index.html             # Landing page
│   ├── student-dashboard.html # Student portal
│   ├── ai-chat.html           # AI tutor interface
│   └── translations.js        # i18n
├── 📱 ussd/                   # Africa's Talking
│   └── views.py               # USSD handlers
├── 💰 payments/               # M-Pesa
│   └── views.py               # Payment handlers
├── ⚙️ npk/                    # Django config
│   ├── settings.py            # Settings
│   └── urls.py                # URL routing
├── 📝 manage.py               # Django CLI
├── 🔒 .env                    # Environment vars
├── 📋 requirements.txt        # Dependencies
└── 🚀 Procfile                # Railway config
```

---

## 🎯 User Roles

### 1. **Students**
- Access lessons and quizzes
- Chat with AI tutor
- Track progress
- Earn badges and streaks

### 2. **Mentors**
- Create/grade assignments
- Monitor student progress
- Provide feedback
- Manage curriculum

### 3. **Parents**
- View child's progress
- Receive notifications
- Track attendance
- Communication with mentors

### 4. **Admin**
- Manage all users
- System configuration
- Analytics dashboard
- Content moderation

---

## 🔧 Development

### Running Tests:
```cmd
python manage.py test
```

### Create Migrations:
```cmd
python manage.py makemigrations
python manage.py migrate
```

### Access Django Shell:
```cmd
python manage.py shell
```

### Collect Static Files:
```cmd
python manage.py collectstatic
```

---

## 🌍 USSD Integration

Students can access lessons via feature phones:

```
Dial: *384*96# (Africa's Talking sandbox)
```

**USSD Menu:**
1. Learn → Select subject
2. Quiz → Take test
3. Progress → View scores
4. Ask AI → Text-based tutor

---

## 💳 Payment Integration

### M-Pesa Setup:

1. Get API keys from Safaricom Daraja
2. Update `.env`:
   ```env
   MPESA_CONSUMER_KEY=your-key
   MPESA_CONSUMER_SECRET=your-secret
   MPESA_SHORTCODE=your-paybill
   MPESA_PASSKEY=your-passkey
   ```
3. Test in sandbox mode

---

## 📊 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/v1/students/` | GET | List students |
| `/api/v1/lessons/` | GET | Get lessons |
| `/api/v1/quizzes/` | GET/POST | Quiz management |
| `/api/v1/ai-chat/` | POST | AI tutor chat |
| `/api/v1/progress/` | GET | Student progress |

**Full API documentation:** http://localhost:8000/api/v1/

---

## 🔐 Security

- ✅ Token authentication
- ✅ CSRF protection
- ✅ SQL injection prevention
- ✅ XSS filtering
- ✅ HTTPS enforcement (production)
- ✅ Environment variables for secrets
- ✅ Rate limiting

---

## 🐛 Troubleshooting

### Common Issues:

**1. Database connection error:**
```cmd
# Check PostgreSQL is running
# Verify credentials in .env
python manage.py migrate
```

**2. AI not responding:**
```cmd
# Check OPENAI_API_KEY in .env
# Verify API key is valid
# Check account has credits
```

**3. Static files not loading:**
```cmd
python manage.py collectstatic
# Check STATIC_ROOT in settings.py
```

**4. Port already in use:**
```cmd
python manage.py runserver 8080
```

---

## 📝 Environment Variables

Create `.env` file in root:

```env
# Django
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Database (Supabase)
DB_NAME=postgres
DB_USER=postgres.xxxxx
DB_PASSWORD=your-password
DB_HOST=db.xxxxx.supabase.co
DB_PORT=5432

# AI
OPENAI_API_KEY=sk-your-key

# USSD
AFRICAS_TALKING_USERNAME=sandbox
AT_API_KEY=your-key

# Payments
MPESA_CONSUMER_KEY=your-key
MPESA_CONSUMER_SECRET=your-secret
MPESA_SHORTCODE=123456
MPESA_PASSKEY=your-passkey
```

---

## 📞 Support

- **Email:** support@nurturingpotential.co.ke
- **GitHub Issues:** [Report a bug](https://github.com/YOUR_USERNAME/elimu-yangu/issues)
- **Documentation:** See guides in project root

---

## 📄 License

This project is developed for Nurturing Potential Kenya.

---

## 🙏 Acknowledgments

- **Nurturing Potential Kenya** - Vision and requirements
- **OpenAI** - AI tutor capabilities
- **Africa's Talking** - USSD infrastructure
- **Safaricom** - M-Pesa payment gateway
- **Supabase** - Database hosting
- **Railway** - App deployment

---

## 🎯 Roadmap

- [x] Core learning platform
- [x] AI tutor integration
- [x] USSD support
- [x] Multi-role dashboards
- [ ] Mobile app (React Native)
- [ ] Offline mode
- [ ] Peer-to-peer learning
- [ ] Gamification system
- [ ] Certificate generation
- [ ] SMS notifications

---

## 👥 Contributing

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Built with ❤️ for Kenyan students**

🚀 **Get Started:** Run `setup_first_time.bat` to begin!

📚 **Learn More:** Check [SETUP_GUIDE.md](SETUP_GUIDE.md)

☁️ **Deploy:** See [RAILWAY_DEPLOY.md](RAILWAY_DEPLOY.md)