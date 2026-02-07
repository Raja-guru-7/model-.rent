# 🚀 PeerShare - Quick Start Guide

## ✅ You're Almost There!

Your project is **100% complete** and ready to run. Follow these simple steps:

---

## 📝 Step-by-Step Instructions

### 1️⃣ Start the Development Server

Open your terminal in the project folder and run:

```bash
npm run dev
```

You should see:
```
▲ Next.js 14.x.x
- Local:        http://localhost:3000
```

### 2️⃣ Open Your Browser

Go to: **http://localhost:3000**

You should see the **landing page** with:
- ✨ 3D floating cube animation
- 🎨 Glass-morphic design
- 🔘 Login & Sign Up buttons

### 3️⃣ Test the Login Flow

1. Click **"Login"** button (top right)
2. Enter any **10-digit phone number** (e.g., `9876543210`)
3. Click **"Send OTP"**
4. Enter any **4-digit code** (e.g., `1234` or `0000`)
5. Click **"Verify & Login"**

✅ **You'll be redirected to the Dashboard!**

---

## 🎯 What to Explore Next

### Dashboard Features:

1. **Explore Page** (`/dashboard/explore`)
   - Browse rental items
   - See proximity & trust badges
   - View map (placeholder)

2. **Item Details** (Click any item)
   - Trust-based pricing toggle
   - High trust = ₹49 insurance, ₹0 deposit
   - New user = ₹2,500 deposit
   - Book with escrow protection

3. **Profile** (`/dashboard/profile`)
   - View your 99% Trust Score
   - See verification badges
   - Check trust history

4. **Activity Log** (`/dashboard/activity`)
   - Rental history
   - Evidence video links
   - Status tracking

5. **Settings** (`/dashboard/settings`)
   - KYC verification
   - Profile management
   - Security settings

6. **Secure Handover** (After booking)
   - 4-digit OTP entry
   - Bi-directional video recording
   - Evidence capture

---

## 🎨 Design Features to Notice

- **Glassmorphism**: Translucent cards with blur effects
- **Emerald Green Accents**: Trust indicators glow
- **3D Animations**: Floating cube on landing
- **Dark Theme**: Premium slate-950 background
- **Responsive**: Works on mobile, tablet, desktop

---

## 🐛 If Something Doesn't Work

### Port Already in Use?
```bash
npm run dev -- -p 3001
```

### Styles Not Loading?
1. Stop the server (Ctrl+C)
2. Delete `.next` folder
3. Run `npm run dev` again

### TypeScript Errors?
```bash
npm install
```

---

## 📱 Test on Mobile

1. Find your computer's IP address
2. Access from phone: `http://YOUR_IP:3000`
3. Test responsive design!

---

## ✨ You're All Set!

The app is **fully functional** with mock data. When you're ready to connect APIs, just replace the mock data with real API calls.

**Enjoy exploring PeerShare! 🎉**

