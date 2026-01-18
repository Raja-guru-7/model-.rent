'use client'

export default function FloatingCube() {
  return (
    <div className="relative w-96 h-96 perspective-1000">
      <div className="absolute inset-0 animate-float">
        <div 
          className="w-full h-full relative animate-rotate-slow"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Front Face */}
          <div 
            className="absolute inset-0 glass-strong rounded-2xl border border-emerald-500/20"
            style={{ 
              transform: 'translateZ(100px)',
              boxShadow: '0 0 60px rgba(52, 211, 153, 0.3), inset 0 0 60px rgba(52, 211, 153, 0.1)'
            }}
          />
          
          {/* Back Face */}
          <div 
            className="absolute inset-0 glass-strong rounded-2xl border border-blue-500/20"
            style={{ 
              transform: 'translateZ(-100px) rotateY(180deg)',
              boxShadow: '0 0 60px rgba(59, 130, 246, 0.3), inset 0 0 60px rgba(59, 130, 246, 0.1)'
            }}
          />
          
          {/* Right Face */}
          <div 
            className="absolute inset-0 glass-strong rounded-2xl border border-emerald-500/20"
            style={{ 
              transform: 'rotateY(90deg) translateZ(100px)',
              boxShadow: '0 0 60px rgba(52, 211, 153, 0.3)'
            }}
          />
          
          {/* Left Face */}
          <div 
            className="absolute inset-0 glass-strong rounded-2xl border border-emerald-500/20"
            style={{ 
              transform: 'rotateY(-90deg) translateZ(100px)',
              boxShadow: '0 0 60px rgba(52, 211, 153, 0.3)'
            }}
          />
          
          {/* Top Face */}
          <div 
            className="absolute inset-0 glass-strong rounded-2xl border border-emerald-500/20"
            style={{ 
              transform: 'rotateX(90deg) translateZ(100px)',
              boxShadow: '0 0 60px rgba(52, 211, 153, 0.3)'
            }}
          />
          
          {/* Bottom Face */}
          <div 
            className="absolute inset-0 glass-strong rounded-2xl border border-emerald-500/20"
            style={{ 
              transform: 'rotateX(-90deg) translateZ(100px)',
              boxShadow: '0 0 60px rgba(52, 211, 153, 0.3)'
            }}
          />
        </div>
      </div>
    </div>
  )
}

