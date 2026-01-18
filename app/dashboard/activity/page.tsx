'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Play, Calendar, MapPin, Shield } from 'lucide-react'

const mockActivity = [
  {
    id: 1,
    item: 'Canon EOS R5 Camera',
    owner: 'John Doe',
    status: 'Completed',
    date: '2024-01-15',
    duration: '3 days',
    amount: 3649,
    handoverProof: 'https://example.com/video1.mp4',
    returnProof: 'https://example.com/video2.mp4',
  },
  {
    id: 2,
    item: 'MacBook Pro 16" M2',
    owner: 'Jane Smith',
    status: 'Active',
    date: '2024-01-20',
    duration: '5 days',
    amount: 12549,
    handoverProof: 'https://example.com/video3.mp4',
    returnProof: null,
  },
  {
    id: 3,
    item: 'DJI Mavic 3 Drone',
    owner: 'Mike Johnson',
    status: 'Completed',
    date: '2024-01-10',
    duration: '2 days',
    amount: 3649,
    handoverProof: 'https://example.com/video4.mp4',
    returnProof: 'https://example.com/video5.mp4',
  },
  {
    id: 4,
    item: 'Sony A7S III Camera',
    owner: 'Sarah Williams',
    status: 'Cancelled',
    date: '2024-01-18',
    duration: '-',
    amount: 0,
    handoverProof: null,
    returnProof: null,
  },
]

export default function ActivityLogPage() {
  const [selectedProof, setSelectedProof] = useState<string | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
      case 'Active':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/40'
      case 'Cancelled':
        return 'bg-red-500/20 text-red-400 border-red-500/40'
      default:
        return 'bg-slate-500/20 text-slate-400 border-slate-500/40'
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-100 mb-2">Activity Log</h1>
        <p className="text-slate-400">Evidence Vault - Your complete rental history</p>
      </div>

      <div className="space-y-4">
        {mockActivity.map((activity) => (
          <div
            key={activity.id}
            className="glass-strong rounded-xl p-6 border border-white/10 hover:border-emerald-500/30 transition-all"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* Left Section */}
              <div className="flex-1 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-100 mb-1">{activity.item}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
                      <div className="flex items-center gap-1">
                        <Shield className="w-4 h-4" />
                        <span>{activity.owner}</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{activity.date}</span>
                      </div>
                      <span>•</span>
                      <span>{activity.duration}</span>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full border text-xs font-semibold ${getStatusColor(activity.status)}`}>
                    {activity.status}
                  </div>
                </div>

                {/* Evidence Videos */}
                <div className="flex flex-wrap gap-3">
                  {activity.handoverProof && (
                    <button
                      onClick={() => setSelectedProof(activity.handoverProof!)}
                      className="flex items-center gap-2 px-4 py-2 glass rounded-lg border border-white/10 hover:border-emerald-500/40 hover:bg-emerald-500/10 transition-all group"
                    >
                      <Play className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium text-slate-300">🎬 View Handover Proof</span>
                    </button>
                  )}
                  {activity.returnProof && (
                    <button
                      onClick={() => setSelectedProof(activity.returnProof!)}
                      className="flex items-center gap-2 px-4 py-2 glass rounded-lg border border-white/10 hover:border-emerald-500/40 hover:bg-emerald-500/10 transition-all group"
                    >
                      <Play className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium text-slate-300">🎬 View Return Proof</span>
                    </button>
                  )}
                  {!activity.handoverProof && !activity.returnProof && (
                    <span className="text-sm text-slate-500">No evidence available</span>
                  )}
                </div>
              </div>

              {/* Right Section - Amount */}
              {activity.amount > 0 && (
                <div className="text-right">
                  <p className="text-sm text-slate-400 mb-1">Total Amount</p>
                  <p className="text-2xl font-bold text-emerald-400">₹{activity.amount.toLocaleString()}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Video Modal */}
      {selectedProof && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProof(null)}
        >
          <div
            className="glass-strong rounded-2xl p-6 max-w-4xl w-full border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-slate-100">Evidence Video</h3>
              <button
                onClick={() => setSelectedProof(null)}
                className="text-slate-400 hover:text-slate-200"
              >
                ✕
              </button>
            </div>
            <div className="aspect-video glass rounded-lg overflow-hidden border border-white/10">
              <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-950 flex items-center justify-center">
                <div className="text-center">
                  <Play className="w-16 h-16 text-emerald-400 mx-auto mb-2" />
                  <p className="text-slate-400">Video Player</p>
                  <p className="text-sm text-slate-500 mt-1">{selectedProof}</p>
                  <p className="text-xs text-slate-600 mt-2">(Cloudinary video link)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

