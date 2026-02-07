# PeerShare - Complete Setup Guide

## 🚀 Quick Start (3 Steps)

### Step 1: Install Dependencies
```bash
npm install
```
or
```bash
yarn install
```

### Step 2: Start Development Server
```bash
npm run dev
```
or
```bash
yarn dev
```

### Step 3: Open in Browser
Navigate to: **http://localhost:3000**

---

## 📋 Complete Setup Checklist

### ✅ Prerequisites
- [x] Node.js 18+ installed
- [x] npm or yarn installed
- [x] Code editor (VS Code recommended)

### ✅ Project Files
- [x] All pages created
- [x] Components ready
- [x] Tailwind CSS configured
- [x] TypeScript configured

### ✅ Next Steps After Running

1. **Test Landing Page**
   - Visit `http://localhost:3000`
   - You should see the 3D floating cube animation
   - Click "Login" or "Sign Up"

2. **Test Login Flow**
   - Enter any 10-digit phone number (e.g., `9876543210`)
   - Click "Send OTP"
   - Enter any 4-digit OTP (e.g., `1234`)
   - Click "Verify & Login"
   - You'll be redirected to the dashboard

3. **Explore Dashboard**
   - Browse items in "Explore" page
   - Check your "Profile" for trust score
   - View "Activity Log" for rental history
   - Access "Settings" for KYC verification

---

## 🎯 Available Routes

### Public Routes
- `/` - Landing page
- `/auth/login` - Login page
- `/auth/signup` - Sign up page

### Dashboard Routes (Protected)
- `/dashboard` - Redirects to explore
- `/dashboard/explore` - Browse items
- `/dashboard/explore/[id]` - Item details
- `/dashboard/profile` - Trust dashboard
- `/dashboard/saved` - Wishlist
- `/dashboard/activity` - Activity log
- `/dashboard/settings` - KYC & settings
- `/dashboard/handover/[id]` - Secure handover

---

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

---

## 🐛 Troubleshooting

### Issue: "Cannot find module"
**Solution:** Run `npm install` again

### Issue: Port 3000 already in use
**Solution:** 
```bash
# Kill the process or use a different port
npm run dev -- -p 3001
```

### Issue: Styles not loading
**Solution:** 
- Check if `tailwind.config.ts` is correct
- Verify `postcss.config.js` exists
- Restart the dev server

### Issue: TypeScript errors
**Solution:**
- Run `npm install` to ensure all types are installed
- Check `tsconfig.json` configuration

---

## 📝 Testing the App

### Login Credentials (Mock)
- **Phone:** Any 10-digit number
- **OTP:** Any 4-digit code

### Test Flow
1. Landing Page → Click "Login"
2. Enter phone: `9876543210`
3. Enter OTP: `1234`
4. Explore dashboard features
5. Click on any item to see details
6. Test trust-based pricing toggle
7. Navigate through all sidebar pages

---

## 🎨 Features to Test

- ✅ 3D floating cube animation
- ✅ Glassmorphic UI elements
- ✅ Trust score indicators
- ✅ Item browsing with map
- ✅ Trust-based pricing
- ✅ Secure handover screen
- ✅ Activity log with evidence
- ✅ Profile & KYC settings

---

## 🔄 Next Steps (When Ready for APIs)

1. Replace mock data with API calls
2. Add authentication state management
3. Connect to backend endpoints
4. Implement real OTP verification
5. Add payment integration
6. Connect video recording to storage

---

## 📞 Need Help?

If you encounter any issues:
1. Check the browser console for errors
2. Verify all dependencies are installed
3. Ensure Node.js version is 18+
4. Try clearing `.next` folder and rebuilding

---

**You're all set! 🎉**

