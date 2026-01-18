'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import FloatingCube from '@/components/FloatingCube'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0D0D0D] overflow-hidden">
      {/* Navigation */}
      <nav className="absolute top-0 w-full z-50 p-8">
        <div className="max-w-7xl mx-auto flex justify-end gap-4">
          <Link 
            href="/auth/login"
            className="glass px-6 py-3 rounded-full text-slate-200 hover:bg-white/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(52,211,153,0.3)]"
          >
            Login
          </Link>
          <Link 
            href="/auth/signup"
            className="glass px-6 py-3 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(52,211,153,0.5)]"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex items-center justify-between min-h-screen px-8 md:px-16 lg:px-24">
        <div className="flex-1 max-w-2xl z-10">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-slate-100 leading-tight mb-6">
            Rent Anything.
            <br />
            <span className="text-emerald-400 drop-shadow-[0_0_20px_rgba(52,211,153,0.6)]">
              Locally.
            </span>
            <br />
            Securely.
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 mb-12 leading-relaxed">
            A hyper-local peer-to-peer rental marketplace powered by blockchain trust
            and secure escrow protection.
          </p>
          <Link
            href="/auth/signup"
            className="inline-flex items-center gap-3 glass-strong px-8 py-4 rounded-full text-lg font-semibold text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/20 transition-all duration-300 hover:shadow-[0_0_40px_rgba(52,211,153,0.6)] group"
          >
            Get Started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 3D Floating Element */}
        <div className="hidden lg:block flex-1 flex items-center justify-center relative">
          <FloatingCube />
        </div>
      </div>

      {/* Decorative Gradient Orbs */}
      <div className="fixed top-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -z-0 animate-pulse" />
      <div className="fixed bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-0 animate-pulse" style={{ animationDelay: '1s' }} />
    </div>
  )
}

