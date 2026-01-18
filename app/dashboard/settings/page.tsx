'use client'

import { useState } from 'react'
import { User, Smartphone, Mail, CreditCard, FileText, Shield, CheckCircle2, Upload } from 'lucide-react'

const mockUserData = {
  name: 'R G',
  email: 'r.g@example.com',
  phone: '+91 9876543210',
  bankAccount: '**** **** **** 1234',
}

const kycStatus = {
  identity: { verified: true, documents: ['Aadhaar Card'] },
  address: { verified: true, documents: ['Utility Bill'] },
  bank: { verified: true, documents: ['Bank Statement'] },
  selfie: { verified: true, documents: ['Selfie Verification'] },
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'kyc' | 'security'>('profile')
  const [formData, setFormData] = useState(mockUserData)

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle update logic
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-100 mb-2">Settings</h1>
        <p className="text-slate-400">Manage your account, KYC & identity verification</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('profile')}
          className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
            activeTab === 'profile'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
              : 'glass text-slate-400 hover:text-slate-200 border border-white/10'
          }`}
        >
          <User className="w-4 h-4" />
          Profile
        </button>
        <button
          onClick={() => setActiveTab('kyc')}
          className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
            activeTab === 'kyc'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
              : 'glass text-slate-400 hover:text-slate-200 border border-white/10'
          }`}
        >
          <Shield className="w-4 h-4" />
          KYC & Identity
        </button>
        <button
          onClick={() => setActiveTab('security')}
          className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
            activeTab === 'security'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
              : 'glass text-slate-400 hover:text-slate-200 border border-white/10'
          }`}
        >
          <Shield className="w-4 h-4" />
          Security
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'profile' && (
        <div className="glass-strong rounded-2xl p-8 border border-white/10">
          <h2 className="text-2xl font-bold text-slate-100 mb-6">Profile Information</h2>
          
          <form onSubmit={handleUpdate} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 glass rounded-lg border border-white/10 focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-100 placeholder:text-slate-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 glass rounded-lg border border-white/10 focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-100 placeholder:text-slate-500 transition-all"
                />
              </div>
              <p className="mt-1 text-xs text-slate-500">Email verified ✓</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Mobile Number</label>
              <div className="relative">
                <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 glass rounded-lg border border-white/10 focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-100 placeholder:text-slate-500 transition-all"
                />
              </div>
              <p className="mt-1 text-xs text-slate-500">Phone verified ✓</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Bank Account</label>
              <div className="relative">
                <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={formData.bankAccount}
                  readOnly
                  className="w-full pl-12 pr-4 py-3 glass rounded-lg border border-white/10 text-slate-100 bg-slate-900/30"
                />
              </div>
              <p className="mt-1 text-xs text-slate-500">Bank account verified ✓</p>
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-semibold hover:bg-emerald-500/30 hover:shadow-[0_0_30px_rgba(52,211,153,0.5)] transition-all duration-300"
            >
              Update Profile
            </button>
          </form>
        </div>
      )}

      {activeTab === 'kyc' && (
        <div className="space-y-6">
          {/* KYC Status Overview */}
          <div className="glass-strong rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-100 mb-2">KYC Verification Status</h2>
                <p className="text-slate-400">Complete your identity verification to unlock all features</p>
              </div>
              <div className="text-right">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-500/40">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="font-semibold text-emerald-400">100% Complete</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(kycStatus).map(([key, status]) => (
                <div
                  key={key}
                  className={`p-4 rounded-lg border ${
                    status.verified
                      ? 'bg-emerald-500/10 border-emerald-500/30'
                      : 'bg-slate-800/50 border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-slate-100 capitalize">{key} Verification</h3>
                    {status.verified ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <div className="w-5 h-5 border-2 border-slate-500 rounded-full" />
                    )}
                  </div>
                  <div className="space-y-2">
                    {status.documents.map((doc, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-slate-400">
                        <FileText className="w-4 h-4" />
                        <span>{doc}</span>
                        {status.verified && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 ml-auto" />
                        )}
                      </div>
                    ))}
                  </div>
                  {!status.verified && (
                    <button className="mt-3 w-full py-2 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-sm font-semibold hover:bg-emerald-500/30 transition-all">
                      Upload Documents
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Document Upload */}
          <div className="glass-strong rounded-2xl p-6 border border-white/10">
            <h2 className="text-xl font-bold text-slate-100 mb-4">Upload New Documents</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass rounded-lg p-6 border border-white/10 border-dashed text-center hover:border-emerald-500/40 transition-all cursor-pointer group">
                <Upload className="w-8 h-8 text-slate-600 mx-auto mb-2 group-hover:text-emerald-400 transition-colors" />
                <p className="text-sm font-medium text-slate-300 mb-1">Identity Proof</p>
                <p className="text-xs text-slate-500">Aadhaar, Passport, or Driving License</p>
              </div>
              <div className="glass rounded-lg p-6 border border-white/10 border-dashed text-center hover:border-emerald-500/40 transition-all cursor-pointer group">
                <Upload className="w-8 h-8 text-slate-600 mx-auto mb-2 group-hover:text-emerald-400 transition-colors" />
                <p className="text-sm font-medium text-slate-300 mb-1">Address Proof</p>
                <p className="text-xs text-slate-500">Utility bill or bank statement</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="glass-strong rounded-2xl p-8 border border-white/10">
          <h2 className="text-2xl font-bold text-slate-100 mb-6">Security Settings</h2>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 glass rounded-lg border border-white/10">
              <div>
                <h3 className="font-semibold text-slate-100 mb-1">Two-Factor Authentication</h3>
                <p className="text-sm text-slate-400">Add an extra layer of security to your account</p>
              </div>
              <button className="px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-sm font-semibold hover:bg-emerald-500/30 transition-all">
                Enable 2FA
              </button>
            </div>

            <div className="flex items-center justify-between p-4 glass rounded-lg border border-white/10">
              <div>
                <h3 className="font-semibold text-slate-100 mb-1">Login Notifications</h3>
                <p className="text-sm text-slate-400">Get notified when someone logs into your account</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 glass rounded-lg border border-white/10">
              <div>
                <h3 className="font-semibold text-slate-100 mb-1">Change Password</h3>
                <p className="text-sm text-slate-400">Update your account password</p>
              </div>
              <button className="px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-sm font-semibold hover:bg-emerald-500/30 transition-all">
                Change
              </button>
            </div>

            <div className="pt-6 border-t border-white/10">
              <button className="px-6 py-3 rounded-lg bg-red-500/20 text-red-400 border border-red-500/40 font-semibold hover:bg-red-500/30 transition-all">
                Deactivate Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

