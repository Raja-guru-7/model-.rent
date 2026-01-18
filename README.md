# PeerShare - Secure P2P Rental Marketplace

A premium, ultra-modern React (Next.js) frontend prototype for a hyper-local peer-to-peer rental marketplace with a focus on trust, security, and glassmorphic design.

## 🎨 Design Features

- **Premium Dark Mode**: Deep slate-950 background (#0D0D0D)
- **Glassmorphism**: Translucent cards with backdrop blur
- **Neon/Emerald Accents**: Trust indicators with glowing effects
- **3D Animations**: Floating cube on landing page
- **Bold Typography**: Clean, modern Inter font

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
├── app/
│   ├── auth/              # Authentication pages
│   │   ├── login/         # Login with OTP
│   │   └── signup/        # Sign up page
│   ├── dashboard/         # Main dashboard
│   │   ├── explore/       # Item discovery & detail
│   │   ├── profile/       # Trust dashboard
│   │   ├── saved/         # Wishlist
│   │   ├── activity/      # Evidence vault
│   │   ├── settings/      # KYC & identity
│   │   └── handover/      # Secure handover screen
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/
│   ├── DashboardLayout.tsx # Main dashboard wrapper
│   └── FloatingCube.tsx    # 3D animated element
└── public/                 # Static assets
```

## ✨ Key Features

### Landing Page
- Minimalist Apple-style hero section
- Floating 3D animated cube
- Glass-morphic navigation buttons

### Authentication
- Mobile OTP login flow
- Secure sign-up process
- Smooth page transitions

### Dashboard
- Glass-morphic sidebar with user profile
- 99% Trust Score indicator with glow effect
- Mode toggle: Renter ↔ Lender
- Responsive navigation

### Explore Page
- Hyper-local item discovery
- Map view placeholder
- Trust tier badges
- Proximity indicators

### Item Detail
- Trust-based pricing toggle
- High trust users: ₹49 insurance, ₹0 deposit
- New users: ₹2,500 refundable deposit
- Escrow protection booking

### Secure Handover
- 4-digit OTP verification
- Bi-directional video recording zones
- Live camera only (no gallery uploads)
- Security viewfinder UI

### Activity Log
- Complete rental history
- Evidence video links
- Status tracking (Active/Completed/Cancelled)

### Profile & Settings
- Trust score visualization
- KYC verification status
- Identity badges
- Security settings

## 🎯 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: CSS Keyframes + Tailwind
- **TypeScript**: Full type safety

## 🔒 Security Features (UI)

- OTP-based authentication
- Trust score system
- Escrow protection indicators
- Bi-directional video evidence
- Gallery upload prevention
- KYC verification status

## 📝 Notes

- This is a **frontend prototype only**
- All data is mocked (no API integrations)
- Ready for API optimization when backend is ready
- Responsive design (mobile-first approach)

## 🎨 Color Palette

- Background: `#0D0D0D` (slate-950)
- Primary Accent: Emerald Green (`#10b981`)
- Trust Indicators: Glowing emerald-400
- Text: Slate-200/300 for readability
- Glass Effects: `rgba(255, 255, 255, 0.05-0.08)`

## 📱 Responsive Breakpoints

- Mobile: Default (< 768px)
- Tablet: md (768px+)
- Desktop: lg (1024px+)

---

Built with ❤️ for secure P2P rentals

