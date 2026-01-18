'use client'

import Link from 'next/link'
import { MapPin, Shield, Heart, Trash2 } from 'lucide-react'
import { useState } from 'react'

const mockSavedItems = [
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
]

export default function SavedAssetsPage() {
  const [savedItems, setSavedItems] = useState(mockSavedItems)

  const handleRemove = (id: number) => {
    setSavedItems(savedItems.filter(item => item.id !== id))
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-100 mb-2">Saved Assets</h1>
        <p className="text-slate-400">Your wishlist of items to rent</p>
      </div>

      {savedItems.length === 0 ? (
        <div className="glass-strong rounded-2xl p-12 border border-white/10 text-center">
          <Heart className="w-16 h-16 text-slate-700 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-300 mb-2">No Saved Items</h2>
          <p className="text-slate-500 mb-6">Start exploring and save items you want to rent later</p>
          <Link
            href="/dashboard/explore"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-semibold hover:bg-emerald-500/30 hover:shadow-[0_0_30px_rgba(52,211,153,0.5)] transition-all duration-300"
          >
            Explore Items
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedItems.map((item) => (
            <div
              key={item.id}
              className="glass-strong rounded-xl overflow-hidden border border-white/10 hover:border-emerald-500/30 transition-all group relative"
            >
              <Link href={`/dashboard/explore/${item.id}`}>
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
                        <span className="text-xs font-semibold text-emerald-400">
                          {item.trustTier.split(' ')[1]}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>

              <div className="p-4">
                <Link href={`/dashboard/explore/${item.id}`}>
                  <h3 className="font-bold text-lg text-slate-100 mb-2 group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>
                </Link>
                
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-2xl font-bold text-emerald-400">₹{item.price.toLocaleString()}</p>
                    <p className="text-sm text-slate-400">per day</p>
                  </div>
                  
                  <div className="flex items-center gap-1 text-slate-400 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{item.distance} km</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link
                    href={`/dashboard/explore/${item.id}`}
                    className="flex-1 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-center font-semibold hover:bg-emerald-500/30 transition-all text-sm"
                  >
                    View Details
                  </Link>
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="px-3 py-2 rounded-lg glass border border-white/10 text-slate-400 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/40 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

