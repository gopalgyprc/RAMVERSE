'use client'

import { motion } from 'framer-motion'

export function HeroSacredRings({
  tiltX = 0,
  tiltY = 0,
}: {
  tiltX?: number
  tiltY?: number
}) {
  return (
    <div
      className="pointer-events-none absolute right-[5%] top-1/2 hidden -translate-y-1/2 lg:block"
      style={{
        perspective: 1200,
        transformStyle: 'preserve-3d',
      }}
      aria-hidden
    >
      <motion.div
        animate={{
          rotateX: 62 + tiltY * 12,
          rotateY: -18 + tiltX * 16,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 60 }}
        className="relative size-80 xl:size-96"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Ambient Outer Halo */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-500/10 via-yellow-500/5 to-transparent blur-2xl" />

        {/* Outer Celestial Ring with Perpetual 3D Spin */}
        <motion.div
          animate={{ rotateZ: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-primary/25 shadow-[0_0_25px_rgba(234,179,8,0.12)]"
        >
          {/* Orbital Waypoint Orbs */}
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <div
              key={deg}
              className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/80 bg-background shadow-[0_0_8px_var(--gold)]"
              style={{
                transformOrigin: '50% 192px',
                transform: `rotate(${deg}deg) translate(0, 0)`,
              }}
            />
          ))}
        </motion.div>

        {/* Middle Dashed Yantra Ring Counter-Spin */}
        <motion.div
          animate={{ rotateZ: -360 }}
          transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-8 rounded-full border border-dashed border-primary/40"
        />

        {/* Inner Geometric Star / 8-Ray Compass */}
        <motion.div
          animate={{ rotateZ: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-16 flex items-center justify-center rounded-full border border-primary/30 bg-primary/5 backdrop-blur-[1px]"
        >
          {/* 8-Ray Cardinal Lines */}
          {[0, 45, 90, 135].map((deg) => (
            <div
              key={deg}
              className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-primary/40 to-transparent"
              style={{ transform: `rotate(${deg}deg)` }}
            />
          ))}

          {/* Central Glowing Bindu / Sun Core */}
          <div className="relative size-7 rounded-full border border-primary/80 bg-primary/20 shadow-[0_0_18px_rgba(245,190,80,0.8)]">
            <div className="absolute inset-1 animate-ping rounded-full bg-primary/40" />
            <div className="absolute inset-1.5 rounded-full bg-primary" />
          </div>
        </motion.div>

        {/* Floating 3D Depth Rings */}
        <motion.div
          animate={{ rotateZ: 360, z: 35 }}
          transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-24 rounded-full border border-primary/50"
          style={{ transform: 'translateZ(35px)' }}
        />
        <motion.div
          animate={{ rotateZ: -360, z: -35 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-28 rounded-full border border-dashed border-amber-300/35"
          style={{ transform: 'translateZ(-35px)' }}
        />
      </motion.div>
    </div>
  )
}
