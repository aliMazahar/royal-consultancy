# Royal Consultancy - Deployment Guide

## Prerequisites (5 minutes to set up)

### 1. Create Free Accounts (if not already done)
- **GitHub:** https://github.com/signup (free forever)
- **Vercel:** https://vercel.com/signup (free tier included)
- **Render.com:** https://render.com (free tier available)

### 2. Install Git
- Download from: https://git-scm.com/download/win
- Or use: `winget install Git.Git` in PowerShell

---

## Step 1: Push Code to GitHub (5 minutes)

### 1a. Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `royal-consultancy`
3. Description: "Multi-service consulting platform - Angular + FastAPI MVP"
4. Choose: Public (so Vercel/Render can access)
5. Click "Create repository"
6. Copy the HTTPS URL (you'll need it next)

### 1b. Initialize Git Locally & Push
```powershell
cd "C:\Users\mazahar.khansa\OneDrive - Perficient, Inc\Documents\Personal\Gemini\Projects\Claude - Project1\royal-consultancy"

git config --global user.name "Your Name"
git config --global user.email "your.email@gmail.com"

git init
git add .
git commit -m "Royal Consultancy MVP - Production ready"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/royal-consultancy.git
git push -u origin main
```

✅ Your code is now on GitHub!

---

## Step 2: Deploy Frontend to Vercel (3 minutes)

### 2a. Connect Vercel
1. Go to https://vercel.com/dashboard
2. Click "Add New..." → "Project"
3. Click "Import Git Repository"
4. Paste your GitHub repo URL
5. Click "Import"

### 2b. Configure Vercel
1. **Framework:** Angular (auto-detected)
2. **Build Command:** Keep default: `ng build`
3. **Output Directory:** Keep default: `.next` or leave empty
4. **Environment Variables:** None needed (for MVP)
5. Click "Deploy"

**⏳ Wait 2-3 minutes for deployment...**

✅ Your frontend is LIVE! Vercel will show you the URL like:
```
https://royal-consultancy-xxxxx.vercel.app
```

---

## Step 3: Deploy Backend to Render (5 minutes)

### 3a. Connect Render
1. Go to https://render.com/dashboard
2. Click "New +" → "Web Service"
3. Click "Connect GitHub"
4. Authorize Render to access GitHub
5. Select your `royal-consultancy` repository
6. Click "Connect"

### 3b. Configure Render
Fill in these settings:

| Field | Value |
|-------|-------|
| Name | `royal-consultancy-api` |
| Environment | `Python 3` |
| Build Command | `pip install -r backend/requirements.txt && cd backend && alembic upgrade head` |
| Start Command | `cd backend && uvicorn app.main:app --host 0.0.0.0 --port $PORT` |
| Region | Choose closest to you |

### 3c. Add Environment Variables
Click "Advanced" → "Add Environment Variable"

**Variable 1:**
- Key: `DATABASE_URL`
- Value: `sqlite+aiosqlite:///./royal_consultancy.db`

**Variable 2:**
- Key: `CORS_ORIGINS`
- Value: `["https://royal-consultancy-xxxxx.vercel.app", "http://localhost:3000", "http://localhost:4200"]`
  - Replace `xxxxx` with your Vercel subdomain

### 3d. Deploy
Click "Create Web Service"

**⏳ Wait 3-5 minutes for deployment...**

✅ Your backend is LIVE! Render will show you the URL like:
```
https://royal-consultancy-api.onrender.com
```

---

## Step 4: Connect Frontend to Backend (2 minutes)

### 4a. Update Environment File
Edit: `frontend/src/environments/environment.prod.ts`

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://royal-consultancy-api.onrender.com/api/v1',
  // Replace with your actual Render URL
};
```

### 4b. Push to GitHub
```powershell
git add frontend/src/environments/environment.prod.ts
git commit -m "Update backend API URL for production"
git push origin main
```

### 4c. Redeploy Frontend
1. Go to your Vercel project: https://vercel.com/dashboard
2. The deployment should auto-trigger when you pushed
3. Wait for it to complete (2-3 minutes)

✅ Frontend now connected to live backend!

---

## Step 5: Test Your Live Website! 🎉

### 5a. Visit Your Site
Open your browser to: **https://royal-consultancy-xxxxx.vercel.app**

### 5b. Test All Features
- ✅ Click through all 10 pages
- ✅ Check responsive design on mobile (press F12 → mobile view)
- ✅ Go to Contact page
- ✅ Fill and submit contact form
- ✅ Check backend: https://your-render-url/docs

### 5c. Verify Contact Form Works
1. Submit form on your live site
2. Go to: `https://royal-consultancy-api.onrender.com/docs`
3. Find `GET /api/v1/enquiries`
4. Click "Try it out"
5. Click "Execute"
6. ✅ You should see your submission!

---

## Your Live URLs

After deployment, you'll have:

```
📱 Frontend (Vercel):
https://royal-consultancy-xxxxx.vercel.app

🔌 Backend API (Render):
https://royal-consultancy-api.onrender.com

📚 API Documentation (Swagger):
https://royal-consultancy-api.onrender.com/docs
```

---

## Troubleshooting

### Frontend Deployment Failed?
- Check build logs in Vercel dashboard
- Common issue: Check `package.json` has all dependencies
- Solution: `npm install` locally first, then push

### Backend Deployment Failed?
- Check logs in Render dashboard
- Common issue: Python version (needs 3.12+)
- Solution: Check if requirements.txt all packages install locally

### Contact Form Not Working?
- Check browser console for errors (F12)
- Check Render logs for backend errors
- Ensure CORS_ORIGINS includes your Vercel URL
- Verify backend API URL in environment.prod.ts

### API Docs Page Not Loading?
- Backend might still be starting (Render free tier has cold starts)
- Wait 30 seconds and refresh
- Check Render logs for errors

### "502 Bad Gateway" Error?
- Render free tier is waking up
- These services go to sleep after 15 minutes of inactivity
- Wait 1-2 minutes for it to restart
- In production, upgrade to paid tier for always-on

---

## Important Notes

### Free Tier Limitations
**Render.com Free Tier:**
- ⏳ Cold starts (wakes up after 15 mins idle) = 30-60 second delay
- ✅ No problem for MVP/demo
- 💰 Upgrade to paid ($7/month) for always-on

**Vercel Free Tier:**
- ✅ Unlimited deployments
- ✅ No cold starts
- ✅ Perfect for MVP

### Keep It Running
To keep Render from sleeping:
- Option 1: Upgrade to paid tier ($7/month)
- Option 2: Set up a free ping service (UptimeRobot)
- Option 3: Accept cold starts (fine for MVP)

---

## Next Steps (Optional Enhancements)

1. **Add Custom Domain**
   - Vercel: Settings → Domains → Add domain
   - Render: Settings → Custom Domains

2. **Add SSL Certificate**
   - Both platforms include free HTTPS
   - Already enabled!

3. **Monitor Usage**
   - Vercel Analytics: Dashboard → Analytics
   - Render Metrics: Dashboard → Metrics

4. **Enable Logging**
   - Vercel: Settings → Logs
   - Render: Settings → Logs

5. **Set Up Auto-Deploy**
   - Already enabled by default!
   - Push to main → auto-deployed

---

## Support

**Can't deploy? Check these:**
- ✅ All 3 accounts created and authorized?
- ✅ Git installed and configured?
- ✅ Code pushed to GitHub successfully?
- ✅ Vercel/Render connected to GitHub?
- ✅ Environment variables added to Render?
- ✅ CORS_ORIGINS updated with Vercel URL?

**Still stuck?**
- Check Vercel/Render dashboards for error messages
- Review build logs in both platforms
- Verify `.gitignore` isn't hiding important files
- Check local build works: `npm run build:prod` (frontend) and `uvicorn app.main:app` (backend)

---

## Deployment Summary

| Component | Platform | URL Pattern | Time |
|-----------|----------|------------|------|
| Frontend | Vercel | `https://royal-consultancy-xxxxx.vercel.app` | ⏱️ 2-3 min |
| Backend | Render.com | `https://royal-consultancy-api.onrender.com` | ⏱️ 3-5 min |
| **Total** | | | ⏱️ **10-15 min** |

---

**Everything is ready to deploy! Just follow the 5 steps above.** 🚀

Generated: January 2024
