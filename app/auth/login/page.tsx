'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, Shield, Smartphone } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState<'phone' | 'otp'>('phone')
  const router = useRouter()

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault()
    if (phone.length === 10) {
      setStep('otp')
    }
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (otp.length === 4) {
      // Accept any 4-digit OTP for testing
      router.push('/dashboard/explore')
    }
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-blue-500/5" />
      
      {/* Back Button */}
      <Link 
        href="/"
        className="absolute top-8 left-8 glass px-4 py-2 rounded-full flex items-center gap-2 text-slate-300 hover:bg-white/10 transition-all"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </Link>

      <div className="relative z-10 w-full max-w-md">
        {/* Security Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 glass-strong rounded-full mb-4 border border-emerald-500/30">
            <Shield className="w-8 h-8 text-emerald-400" />
          </div>
          <h1 className="text-4xl font-bold text-slate-100 mb-2">Secure Login</h1>
          <p className="text-slate-400">Login via Mobile OTP for maximum security</p>
        </div>

        {/* Login Form */}
        <div className="glass-strong rounded-2xl p-8 border border-white/10 shadow-2xl">
          {step === 'phone' ? (
            <form onSubmit={handleSendOTP} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Mobile Number
                </label>
                <div className="relative">
                  <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="Enter 10-digit mobile number"
                    className="w-full pl-12 pr-4 py-3 glass rounded-lg border border-white/10 focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-100 placeholder:text-slate-500 transition-all"
                    maxLength={10}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-semibold hover:bg-emerald-500/30 hover:shadow-[0_0_30px_rgba(52,211,153,0.5)] transition-all duration-300"
              >
                Send OTP
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Enter 4-Digit OTP
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="0000"
                  className="w-full text-center text-3xl tracking-widest px-4 py-4 glass rounded-lg border border-white/10 focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-100 placeholder:text-slate-500 transition-all"
                  maxLength={4}
                  required
                />
                <p className="mt-2 text-xs text-slate-500 text-center">
                  OTP sent to +91 {phone}
                </p>
                <p className="mt-1 text-xs text-emerald-400/70 text-center">
                  (Enter any 4 digits for testing)
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-semibold hover:bg-emerald-500/30 hover:shadow-[0_0_30px_rgba(52,211,153,0.5)] transition-all duration-300"
              >
                Verify & Login
              </button>

              <button
                type="button"
                onClick={() => setStep('phone')}
                className="w-full py-2 text-sm text-slate-400 hover:text-slate-300 transition-colors"
              >
                Change Number
              </button>
            </form>
          )}

          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-sm text-slate-500">
              Don't have an account?{' '}
              <Link href="/auth/signup" className="text-emerald-400 hover:text-emerald-300 font-medium">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

