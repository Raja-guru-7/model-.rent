'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MapPin, Shield, Search } from 'lucide-react'

const mockItems = [
  {
    id: 1,
    title: 'Canon EOS R5 Camera',
    price: 1200,
    distance: 0.5,
    trustTier: 'Verified Gold Lender',
    image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=800',
  },
  {
    id: 2,
    title: 'MacBook Pro 16" M2',
    price: 2500,
    distance: 1.2,
    trustTier: 'Verified Platinum Lender',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
  },
  {
    id: 3,
    title: 'DJI Mavic 3 Drone',
    price: 1800,
    distance: 0.8,
    trustTier: 'Verified Gold Lender',
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800',
  },
  {
    id: 4,
    title: 'Sony A7S III Camera',
    price: 3500,
    distance: 2.1,
    trustTier: 'Verified Silver Lender',
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800',
  },
  {
    id: 5,
    title: 'PlayStation 5 Console',
    price: 500,
    distance: 0.3,
    trustTier: 'Verified Gold Lender',
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800',
  },
  {
    id: 6,
    title: 'Nikon Z9 Camera Body',
    price: 5500,
    distance: 1.5,
    trustTier: 'Verified Platinum Lender',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800',
  },
]

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedItem, setSelectedItem] = useState<number | null>(null)

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6">
      {/* Left Panel - Item List */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search items to rent..."
              className="w-full pl-12 pr-4 py-3 glass rounded-lg border border-white/10 focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-100 placeholder:text-slate-500 transition-all"
            />
          </div>
        </div>

        {/* Item Grid */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockItems.map((item) => (
              <Link
                key={item.id}
                href={`/dashboard/explore/${item.id}`}
                className="glass-strong rounded-xl overflow-hidden border border-white/10 hover:border-emerald-500/30 transition-all group"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Trust Badge */}
                  <div className="absolute top-3 right-3">
                    <div className="glass px-3 py-1 rounded-full border border-emerald-500/30">
                      <div className="flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-xs font-semibold text-emerald-400">{item.trustTier.split(' ')[1]}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-bold text-lg text-slate-100 mb-2 group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold text-emerald-400">₹{item.price.toLocaleString()}</p>
                      <p className="text-sm text-slate-400">per day</p>
                    </div>
                    
                    <div className="flex items-center gap-1 text-slate-400 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{item.distance} km away</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Map */}
      <div className="lg:w-[500px] h-[600px] lg:h-auto glass-strong rounded-xl overflow-hidden border border-white/10">
        <div className="w-full h-full relative bg-gradient-to-br from-slate-900 to-slate-950 flex items-center justify-center">
          {/* Map Placeholder */}
          <div className="text-center p-8">
            <MapPin className="w-16 h-16 text-emerald-400/30 mx-auto mb-4" />
            <p className="text-slate-400 font-medium">Interactive Map</p>
            <p className="text-sm text-slate-500 mt-2">Hyper-local discovery view</p>
          </div>
          
          {/* Map Pins (Mock) */}
          {mockItems.slice(0, 4).map((item, idx) => (
            <div
              key={item.id}
              className="absolute"
              style={{
                left: `${20 + idx * 20}%`,
                top: `${30 + idx * 15}%`,
              }}
            >
              <div className="relative">
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                <div className="absolute inset-0 w-3 h-3 bg-emerald-400 rounded-full animate-ping opacity-75" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

