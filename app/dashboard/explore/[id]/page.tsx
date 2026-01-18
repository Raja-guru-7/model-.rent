'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, MapPin, Shield, Star, CheckCircle2, Calendar } from 'lucide-react'

const mockItem = {
  id: 1,
  title: 'Canon EOS R5 Camera',
  price: 1200,
  distance: 0.5,
  trustTier: 'Verified Gold Lender',
  trustScore: 98,
  description: 'Professional full-frame mirrorless camera with 45MP sensor, 8K video recording, and advanced autofocus. Perfect for professional photography and videography.',
  owner: 'John Doe',
  ownerAvatar: 'JD',
  rating: 4.9,
  reviews: 127,
  images: [
    'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=800',
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800',
    'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800',
  ],
  features: [
    '45MP Full-Frame Sensor',
    '8K RAW Video',
    'In-Body Image Stabilization',
    'Dual Card Slots',
    'Weather Sealed',
  ],
}

export default function ItemDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [selectedImage, setSelectedImage] = useState(0)
  const [isHighTrust, setIsHighTrust] = useState(true) // User's trust status
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  return (
    <div className="max-w-7xl mx-auto">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-slate-400 hover:text-slate-200 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Explore
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Images & Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Image */}
          <div className="glass-strong rounded-2xl overflow-hidden border border-white/10 aspect-[4/3]">
            <img
              src={mockItem.images[selectedImage]}
              alt={mockItem.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thumbnail Gallery */}
          <div className="flex gap-4">
            {mockItem.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`flex-1 glass rounded-lg overflow-hidden border transition-all ${
                  selectedImage === idx
                    ? 'border-emerald-500/50 ring-2 ring-emerald-500/20'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <img src={img} alt={`${mockItem.title} ${idx + 1}`} className="w-full h-24 object-cover" />
              </button>
            ))}
          </div>

          {/* Description */}
          <div className="glass-strong rounded-2xl p-6 border border-white/10">
            <h2 className="text-2xl font-bold text-slate-100 mb-4">Description</h2>
            <p className="text-slate-300 leading-relaxed">{mockItem.description}</p>
          </div>

          {/* Features */}
          <div className="glass-strong rounded-2xl p-6 border border-white/10">
            <h2 className="text-2xl font-bold text-slate-100 mb-4">Features</h2>
            <div className="grid grid-cols-2 gap-3">
              {mockItem.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span className="text-slate-300">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Owner Info */}
          <div className="glass-strong rounded-2xl p-6 border border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-xl font-bold text-slate-900">
                {mockItem.ownerAvatar}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-slate-100">{mockItem.owner}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                    <span className="text-sm font-semibold text-slate-300">{mockItem.rating}</span>
                  </div>
                  <span className="text-sm text-slate-500">•</span>
                  <span className="text-sm text-slate-500">{mockItem.reviews} reviews</span>
                </div>
              </div>
              <div className="glass px-4 py-2 rounded-full border border-emerald-500/30">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-semibold text-emerald-400">{mockItem.trustScore}% Trust</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Booking Widget */}
        <div className="lg:col-span-1">
          <div className="glass-strong rounded-2xl p-6 border border-white/10 sticky top-8">
            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-emerald-400">₹{mockItem.price.toLocaleString()}</span>
                <span className="text-slate-400">/ day</span>
              </div>
              <div className="flex items-center gap-2 mt-2 text-slate-400">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{mockItem.distance} km away</span>
              </div>
            </div>

            {/* Date Selection */}
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Start Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 glass rounded-lg border border-white/10 focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-100 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">End Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 glass rounded-lg border border-white/10 focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-100 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Trust-Based Pricing Toggle */}
            <div className="glass rounded-xl p-4 mb-6 border border-white/10">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-slate-300">Your Trust Status</span>
                <button
                  onClick={() => setIsHighTrust(!isHighTrust)}
                  className="text-xs text-slate-400 hover:text-slate-300 underline"
                >
                  {isHighTrust ? 'High Trust' : 'New User'}
                </button>
              </div>

              {isHighTrust ? (
                <div className="space-y-2 bg-emerald-500/10 rounded-lg p-3 border border-emerald-500/20">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-300">Insurance Fee</span>
                    <span className="text-sm font-semibold text-emerald-400">₹49</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-300">Security Deposit</span>
                    <span className="text-sm font-semibold text-emerald-400">₹0</span>
                  </div>
                  <p className="text-xs text-emerald-400/80 mt-2">
                    ✓ You qualify for zero deposit coverage
                  </p>
                </div>
              ) : (
                <div className="space-y-2 bg-orange-500/10 rounded-lg p-3 border border-orange-500/20">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-300">Refundable Deposit</span>
                    <span className="text-sm font-semibold text-orange-400">₹2,500</span>
                  </div>
                  <p className="text-xs text-orange-400/80 mt-2">
                    Deposit will be refunded after safe return
                  </p>
                </div>
              )}
            </div>

            {/* Total */}
            <div className="border-t border-white/10 pt-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-400">Rental (3 days)</span>
                <span className="text-slate-300 font-semibold">₹3,600</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-400">Fees</span>
                <span className="text-slate-300 font-semibold">
                  {isHighTrust ? '₹49' : '₹2,500'}
                </span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <span className="text-lg font-bold text-slate-100">Total</span>
                <span className="text-2xl font-bold text-emerald-400">
                  ₹{isHighTrust ? '3,649' : '6,100'}
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => router.push(`/dashboard/handover/${mockItem.id}`)}
              className="w-full py-4 rounded-lg bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 text-emerald-400 border-2 border-emerald-500/40 font-bold text-lg hover:from-emerald-500/30 hover:to-emerald-600/30 hover:shadow-[0_0_40px_rgba(52,211,153,0.6)] transition-all duration-300"
            >
              Book with Escrow Protection
            </button>

            <p className="text-xs text-center text-slate-500 mt-4">
              Your payment is protected by our secure escrow system
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

