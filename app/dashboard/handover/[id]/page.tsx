'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Camera, Lock, AlertCircle, CheckCircle2 } from 'lucide-react'

export default function HandoverPage() {
  const params = useParams()
  const router = useRouter()
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState<'otp' | 'video'>('otp')
  const [ownerRecording, setOwnerRecording] = useState(false)
  const [renterRecording, setRenterRecording] = useState(false)

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (otp.length === 4) {
      setStep('video')
    }
  }

  const handleStartRecording = (type: 'owner' | 'renter') => {
    if (type === 'owner') {
      setOwnerRecording(true)
      setTimeout(() => setOwnerRecording(false), 5000) // Mock 5s recording
    } else {
      setRenterRecording(true)
      setTimeout(() => setRenterRecording(false), 5000) // Mock 5s recording
    }
  }

  if (step === 'otp') {
    return (
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-200 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="glass-strong rounded-2xl p-8 border border-white/10">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 glass rounded-full mb-4 border border-emerald-500/30">
              <Lock className="w-8 h-8 text-emerald-400" />
            </div>
            <h1 className="text-3xl font-bold text-slate-100 mb-2">Secure Handover</h1>
            <p className="text-slate-400">Enter the owner's 4-digit OTP to unlock the contract</p>
          </div>

          <form onSubmit={handleOtpSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Owner's 4-Digit OTP
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="0000"
                className="w-full text-center text-4xl tracking-widest px-4 py-4 glass rounded-lg border border-white/10 focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-100 placeholder:text-slate-500 transition-all"
                maxLength={4}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-semibold hover:bg-emerald-500/30 hover:shadow-[0_0_30px_rgba(52,211,153,0.5)] transition-all duration-300"
            >
              Unlock Contract & Proceed
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-slate-400 hover:text-slate-200 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div className="glass-strong rounded-2xl p-8 border border-white/10 mb-6">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-slate-100 mb-2">Bi-Directional Video Record</h1>
          <p className="text-slate-400">Record both handover videos for evidence</p>
        </div>

        {/* Security Warning */}
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-6 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-400 mb-1">Gallery Uploads Disabled</p>
            <p className="text-sm text-red-400/80">Live camera recording only. This ensures authenticity and prevents tampering.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Zone A - Owner View */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Camera className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg font-bold text-slate-100">Zone A: Dispatch Video</h2>
              <span className="text-xs text-slate-400">(Owner View)</span>
            </div>
            
            <div className="relative aspect-video glass rounded-lg border-2 border-white/20 overflow-hidden" style={{ 
              borderImage: 'linear-gradient(135deg, rgba(52,211,153,0.3), rgba(59,130,246,0.3)) 1',
            }}>
              {/* Viewfinder Corners */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-emerald-400" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-emerald-400" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-emerald-400" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-emerald-400" />
              </div>

              {/* Recording Indicator */}
              {ownerRecording && (
                <div className="absolute top-4 right-4 bg-red-500 rounded-full px-3 py-1.5 flex items-center gap-2 animate-pulse">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <span className="text-xs font-bold text-white">REC</span>
                </div>
              )}

              {/* Camera View Placeholder */}
              <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-950 flex items-center justify-center">
                <div className="text-center">
                  <Camera className="w-16 h-16 text-slate-700 mx-auto mb-2" />
                  <p className="text-sm text-slate-600">Camera Feed</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleStartRecording('owner')}
              disabled={ownerRecording}
              className={`w-full py-3 rounded-lg font-semibold transition-all ${
                ownerRecording
                  ? 'bg-red-500/20 text-red-400 border border-red-500/40 cursor-not-allowed'
                  : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/30 hover:shadow-[0_0_30px_rgba(52,211,153,0.5)]'
              }`}
            >
              {ownerRecording ? 'Recording...' : '🔴 Record Dispatch Video'}
            </button>
          </div>

          {/* Zone B - Renter View */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Camera className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg font-bold text-slate-100">Zone B: Receipt Condition</h2>
              <span className="text-xs text-slate-400">(Renter View)</span>
            </div>
            
            <div className="relative aspect-video glass rounded-lg border-2 border-white/20 overflow-hidden" style={{ 
              borderImage: 'linear-gradient(135deg, rgba(52,211,153,0.3), rgba(59,130,246,0.3)) 1',
            }}>
              {/* Viewfinder Corners */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-emerald-400" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-emerald-400" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-emerald-400" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-emerald-400" />
              </div>

              {/* Recording Indicator */}
              {renterRecording && (
                <div className="absolute top-4 right-4 bg-red-500 rounded-full px-3 py-1.5 flex items-center gap-2 animate-pulse">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <span className="text-xs font-bold text-white">REC</span>
                </div>
              )}

              {/* Camera View Placeholder */}
              <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-950 flex items-center justify-center">
                <div className="text-center">
                  <Camera className="w-16 h-16 text-slate-700 mx-auto mb-2" />
                  <p className="text-sm text-slate-600">Camera Feed</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleStartRecording('renter')}
              disabled={renterRecording}
              className={`w-full py-3 rounded-lg font-semibold transition-all ${
                renterRecording
                  ? 'bg-red-500/20 text-red-400 border border-red-500/40 cursor-not-allowed'
                  : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/30 hover:shadow-[0_0_30px_rgba(52,211,153,0.5)]'
              }`}
            >
              {renterRecording ? 'Recording...' : '🔴 Record Receipt Condition Video'}
            </button>
          </div>
        </div>

        {/* Completion */}
        {ownerRecording === false && renterRecording === false && (
          <div className="mt-6 pt-6 border-t border-white/10">
            <button
              onClick={() => router.push('/dashboard/activity')}
              className="w-full py-4 rounded-lg bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 text-emerald-400 border-2 border-emerald-500/40 font-bold text-lg hover:from-emerald-500/30 hover:to-emerald-600/30 hover:shadow-[0_0_40px_rgba(52,211,153,0.6)] transition-all duration-300 flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              Complete Handover & View Activity Log
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

