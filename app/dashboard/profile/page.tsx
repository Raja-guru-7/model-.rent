'use client'

import { useState } from 'react'
import { Shield, TrendingUp, Award, Star, FileText, CheckCircle2, AlertCircle } from 'lucide-react'

const mockTrustMetrics = {
  overallScore: 99,
  totalRentals: 47,
  successfulReturns: 47,
  disputes: 0,
  avgRating: 4.9,
  verificationLevel: 'Platinum',
  trustBadges: [
    { name: 'Verified Identity', icon: CheckCircle2, verified: true },
    { name: 'KYC Completed', icon: FileText, verified: true },
    { name: 'Phone Verified', icon: CheckCircle2, verified: true },
    { name: 'Email Verified', icon: CheckCircle2, verified: true },
    { name: 'Bank Account Linked', icon: CheckCircle2, verified: true },
  ],
  trustHistory: [
    { month: 'Jan', score: 95 },
    { month: 'Feb', score: 97 },
    { month: 'Mar', score: 98 },
    { month: 'Apr', score: 99 },
    { month: 'May', score: 99 },
  ],
}

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'history'>('overview')

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-100 mb-2">My Profile</h1>
        <p className="text-slate-400">Trust Dashboard & Identity Verification</p>
      </div>

      {/* Trust Score Card */}
      <div className="glass-strong rounded-2xl p-8 border border-white/10 mb-8 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
            {/* Avatar & Main Score */}
            <div className="text-center lg:text-left">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-4xl font-bold text-slate-900 mb-4 mx-auto lg:mx-0">
                RG
              </div>
              <h2 className="text-2xl font-bold text-slate-100 mb-2">R G</h2>
              <p className="text-slate-400 mb-4">Authenticated Node</p>
              
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500/20 border border-emerald-500/40 animate-pulse-glow mb-4">
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xl font-bold text-emerald-400">{mockTrustMetrics.overallScore}% TRUST SCORE</span>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/40">
                <Award className="w-5 h-5 text-blue-400" />
                <span className="font-semibold text-blue-400">{mockTrustMetrics.verificationLevel} Verified</span>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="glass rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm text-slate-400">Total Rentals</span>
                </div>
                <p className="text-2xl font-bold text-slate-100">{mockTrustMetrics.totalRentals}</p>
              </div>

              <div className="glass rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm text-slate-400">Successful</span>
                </div>
                <p className="text-2xl font-bold text-emerald-400">{mockTrustMetrics.successfulReturns}</p>
              </div>

              <div className="glass rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span className="text-sm text-slate-400">Avg Rating</span>
                </div>
                <p className="text-2xl font-bold text-slate-100">{mockTrustMetrics.avgRating}</p>
              </div>

              <div className="glass rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="w-5 h-5 text-slate-400" />
                  <span className="text-sm text-slate-400">Disputes</span>
                </div>
                <p className="text-2xl font-bold text-slate-100">{mockTrustMetrics.disputes}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-6 py-3 rounded-lg font-medium transition-all ${
            activeTab === 'overview'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
              : 'glass text-slate-400 hover:text-slate-200 border border-white/10'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-6 py-3 rounded-lg font-medium transition-all ${
            activeTab === 'history'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
              : 'glass text-slate-400 hover:text-slate-200 border border-white/10'
          }`}
        >
          Trust History
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' ? (
        <div className="space-y-6">
          {/* Verification Badges */}
          <div className="glass-strong rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-400" />
              Identity Verification
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockTrustMetrics.trustBadges.map((badge, idx) => {
                const Icon = badge.icon
                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 p-4 rounded-lg border ${
                      badge.verified
                        ? 'bg-emerald-500/10 border-emerald-500/30'
                        : 'bg-slate-800/50 border-slate-700'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${
                      badge.verified ? 'bg-emerald-500/20' : 'bg-slate-700'
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        badge.verified ? 'text-emerald-400' : 'text-slate-500'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${
                        badge.verified ? 'text-slate-100' : 'text-slate-500'
                      }`}>
                        {badge.name}
                      </p>
                      {badge.verified && (
                        <p className="text-xs text-emerald-400 mt-0.5">Verified</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Trust Benefits */}
          <div className="glass-strong rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              Trust Benefits
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass rounded-lg p-4 border border-emerald-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="font-semibold text-slate-100">Zero Security Deposit</span>
                </div>
                <p className="text-sm text-slate-400">Enjoy rentals without upfront deposits</p>
              </div>
              <div className="glass rounded-lg p-4 border border-emerald-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="font-semibold text-slate-100">Priority Support</span>
                </div>
                <p className="text-sm text-slate-400">Get faster response times from our team</p>
              </div>
              <div className="glass rounded-lg p-4 border border-emerald-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="font-semibold text-slate-100">Instant Bookings</span>
                </div>
                <p className="text-sm text-slate-400">Book items instantly without approval</p>
              </div>
              <div className="glass rounded-lg p-4 border border-emerald-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="font-semibold text-slate-100">Lower Insurance Fees</span>
                </div>
                <p className="text-sm text-slate-400">Pay minimal insurance premiums</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-strong rounded-2xl p-6 border border-white/10">
          <h3 className="text-xl font-bold text-slate-100 mb-6">Trust Score History</h3>
          <div className="h-64 flex items-end gap-4">
            {mockTrustMetrics.trustHistory.map((item, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                <div className="relative w-full bg-slate-800 rounded-t-lg overflow-hidden">
                  <div
                    className="bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t-lg transition-all duration-500"
                    style={{ height: `${(item.score / 100) * 100}%` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-bold text-slate-100">{item.score}%</span>
                  </div>
                </div>
                <span className="text-sm text-slate-400">{item.month}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

