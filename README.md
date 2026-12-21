# Royal Consultancy - Multi-Service Platform

A production-ready web application for Royal Consultancy, providing professional consulting services across 8 major domains: Logistics, Education, Trainings, Catering, Construction, HR & Recruitment, Tax Filing, and Real Estate.

## 🏗️ Technology Stack

**Frontend:**
- Angular 18 (Standalone Components, Signals, Lazy-loaded Routes)
- Tailwind CSS (Responsive UI with custom Royal Consultancy theme)
- RxJS for reactive programming
- Responsive Mobile-First Design

**Backend:**
- Python 3.12+ with FastAPI
- SQLAlchemy ORM (Async support)
- Alembic for database migrations
- Pydantic v2 for data validation
- SQLite (Development) / PostgreSQL (Production-ready)

**Deployment:**
- Vercel (Frontend)
- Render.com (Backend API)
- GitHub (Version Control)

---

## 📋 Project Structure

```
royal-consultancy/
├── frontend/                 # Angular 18 application
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/services/      # API services
│   │   │   ├── shared/components/  # Reusable components
│   │   │   ├── layout/             # Header/Footer
│   │   │   ├── pages/              # Page components
│   │   │   ├── app.routes.ts       # Routing config
│   │   │   └── app.component.ts    # Root component
│   │   ├── environments/           # Environment configs
│   │   └── styles.scss             # Global styles
│   ├── angular.json
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vercel.json                 # Vercel deployment config
│
├── backend/                  # FastAPI application
│   ├── app/
│   │   ├── api/v1/
│   │   │   ├── endpoints/          # API route handlers
│   │   │   └── router.py           # Router configuration
│   │   ├── core/
│   │   │   ├── config.py           # Settings
│   │   │   └── database.py         # Database configuration
│   │   ├── models/                 # SQLAlchemy models
│   │   ├── schemas/                # Pydantic schemas
│   │   └── main.py                 # FastAPI app
│   ├── alembic/                    # Database migrations
│   ├── requirements.txt            # Python dependencies
│   ├── .env.example                # Environment template
│   ├── render.yaml                 # Render deployment config
│   └── alembic.ini                 # Migration config
│
└── README.md                 # This file
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+ and npm
- Python 3.12+
- Git

### Backend Setup

1. **Clone and navigate to backend:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   
   # On Windows:
   venv\Scripts\activate
   
   # On Mac/Linux:
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run migrations:**
   ```bash
   alembic upgrade head
   ```

5. **Start backend server:**
   ```bash
   uvicorn app.main:app --reload
   ```
   - API will be available at: `http://localhost:8000`
   - Swagger docs: `http://localhost:8000/docs`
   - ReDoc: `http://localhost:8000/redoc`

### Frontend Setup

1. **Open new terminal, navigate to frontend:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   # or
   ng serve
   ```
   - App will be available at: `http://localhost:4200`

---

## 📝 API Endpoints

### Health Check
```
GET /health
```
Response: `{ "status": "ok", "service": "Royal Consultancy API" }`

### Services
```
GET /api/v1/services
```
Returns list of all 8 service categories with details.

### Contact Form
```
POST /api/v1/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+919876543210",
  "service": "Logistics Support",
  "subject": "Need freight forwarding",
  "message": "I need to ship goods to Mumbai..."
}
```

### View Enquiries
```
GET /api/v1/enquiries
```
Returns all submitted contact enquiries (admin use).

---

## 🎨 Custom Color Palette

The app uses a professional color scheme:

- **Primary (Navy Blue):** `#0A2342` - Trust, professionalism
- **Accent (Gold):** `#C9A84C` - Premium, elegance
- **Surface:** `#F8F9FA` - Clean backgrounds
- **Text:** `#1A1A2E` - Readable text

Configured in `frontend/tailwind.config.js`

---

## 🔧 Configuration

### Environment Variables

**Backend (.env):**
```env
DATABASE_URL=sqlite+aiosqlite:///./royal_consultancy.db
CORS_ORIGINS=["http://localhost:3000", "http://localhost:4200", "http://127.0.0.1:3000", "http://127.0.0.1:4200"]
```

**Frontend (src/environments/environment.ts):**
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000/api/v1',
};
```

---

## 🧪 Testing

### Backend Testing
```bash
# Run with verbose output
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Testing
```bash
cd frontend
npm test
```

### Integration Testing
1. Start backend on port 8000
2. Start frontend on port 4200
3. Navigate to http://localhost:4200
4. Test all routes and contact form submission

---

## 📦 Build for Production

### Frontend Build
```bash
cd frontend
npm run build:prod
# Output in: dist/frontend/
```

### Backend Preparation
```bash
cd backend
pip install -r requirements.txt
alembic upgrade head
```

---

## 🌐 Deployment

### Deploy Frontend to Vercel

1. **Push code to GitHub:**
   ```bash
   git add .
   git commit -m "Initial Royal Consultancy MVP"
   git push origin main
   ```

2. **Connect to Vercel:**
   - Visit https://vercel.com
   - Sign in or create account
   - Click "New Project"
   - Import your GitHub repository
   - Vercel auto-detects Angular project
   - Set build command: `ng build --configuration production`
   - Set output directory: `dist/frontend`
   - Click "Deploy"

3. **Custom Domain (Optional):**
   - In Vercel project settings
   - Add custom domain
   - Follow DNS configuration

### Deploy Backend to Render

1. **Create Render Account:**
   - Visit https://render.com
   - Sign up/Login
   - Connect GitHub

2. **Create New Web Service:**
   - Click "New +"
   - Select "Web Service"
   - Connect your GitHub repository
   - Settings:
     - **Name:** `royal-consultancy-api`
     - **Environment:** Python 3
     - **Build Command:** `pip install -r requirements.txt && alembic upgrade head`
     - **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - Add environment variables:
     - `DATABASE_URL`: (Render provides SQLite URL or use PostgreSQL)
     - `CORS_ORIGINS`: Include Vercel frontend URL

3. **Deploy:**
   - Click "Create Web Service"
   - Render automatically deploys on push to main
   - API will be available at Render-provided URL

### Update Frontend API URL

After backend deployment:

1. **Update environment.prod.ts:**
   ```typescript
   export const environment = {
     production: true,
     apiUrl: 'https://your-render-url.onrender.com/api/v1',
   };
   ```

2. **Rebuild and redeploy frontend:**
   ```bash
   npm run build:prod
   git add .
   git commit -m "Update backend API URL for production"
   git push origin main
   ```

---

## 📊 Database

### Local Development (SQLite)
Database file: `royal_consultancy.db` in backend root

### Production (PostgreSQL)
Render provides free PostgreSQL. Update `DATABASE_URL` in environment variables.

### Migrations

**Create new migration:**
```bash
cd backend
alembic revision --autogenerate -m "Description of changes"
```

**Apply migrations:**
```bash
alembic upgrade head
```

**Rollback:**
```bash
alembic downgrade -1
```

---

## 📱 Features

### Services Covered
1. **Logistics Support** - Freight, warehousing, customs, delivery
2. **Education & Tuition** - K-12, test prep, online classes
3. **Trainings & Certification** - AWS, Azure, PMP, Six Sigma
4. **Food Catering** - Corporate, wedding, events
5. **Civil Construction** - Design, project mgmt, renovation
6. **HR & Recruitment** - Staffing, payroll, visa assistance
7. **Tax Filing** - ITR, GST, TDS, audit
8. **Real Estate** - Buy/sell, rental, valuation

### Key Components
- Responsive header with mobile menu
- Service card grid with lazy-loaded routes
- Contact form with validation
- FAQ accordions per service
- CTA banners throughout
- Professional footer with links
- Real-time form submission

---

## 🐛 Troubleshooting

### Backend issues

**Port 8000 already in use:**
```bash
# Find and kill process
# Windows:
netstat -ano | findstr :8000

# Mac/Linux:
lsof -i :8000
kill -9 <PID>
```

**Database locked:**
```bash
# Remove database file and recreate
rm royal_consultancy.db
python -c "from app.core.database import Base, engine; Base.metadata.create_all(engine)"
```

### Frontend issues

**Tailwind styles not loading:**
```bash
npm run build
# Delete node_modules and reinstall
rm -rf node_modules
npm install
npm start
```

**Port 4200 already in use:**
```bash
ng serve --port 4300
```

---

## 📧 Support

**Email:** info@royalconsultancy.com  
**Phone:** +91 9876 543 210  
**WhatsApp:** Chat via link at footer

---

## 📄 License

This project is proprietary software for Royal Consultancy. All rights reserved.

---

## 🚀 Next Steps / Future Enhancements

- [ ] Admin dashboard for enquiry management
- [ ] User authentication and login
- [ ] Payment gateway integration
- [ ] SMS/Email notifications
- [ ] Service booking system
- [ ] Blog/Resources section
- [ ] Live chat support
- [ ] Multi-language support
- [ ] Mobile app (React Native/Flutter)
- [ ] Advanced analytics

---

## 📞 Contact Information

**Head Office:**
Royal Consultancy  
123 Business Park  
New Delhi - 110001  
India

**Business Hours:**
- Monday - Friday: 9:00 AM - 6:00 PM
- Saturday: 10:00 AM - 4:00 PM
- Sunday: Closed

**Connect With Us:**
- Facebook: facebook.com/royalconsultancy
- LinkedIn: linkedin.com/company/royalconsultancy
- Twitter: twitter.com/royalconsultancy
- Instagram: instagram.com/royalconsultancy

---

**Version:** 1.0.0  
**Last Updated:** January 2024
