import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import buildtectureLogo from '../../assets/logo/buildtecture-logo.png'

export default function SplashScreen({ onComplete }) {
  const [visible, setVisible] = useState(true)
  const t1 = useRef(null)
  const t2 = useRef(null)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    t1.current = setTimeout(() => setVisible(false), 3200)
    t2.current = setTimeout(() => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
      onComplete?.()
    }, 4000)

    return () => {
      clearTimeout(t1.current)
      clearTimeout(t2.current)
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
  }, [onComplete])

  return (
    <motion.div
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 99999,
        background: 'radial-gradient(ellipse at 50% 40%, #1c160a 0%, #0e0d09 45%, #080808 100%)',
        overflow: 'hidden',
        pointerEvents: visible ? 'all' : 'none',
        /* dead-center everything */
        display: 'grid',
        placeItems: 'center',
      }}
    >
      {/* ── Top gold border ── */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0,
          height: 2,
          transformOrigin: 'center',
          background:
            'linear-gradient(90deg, transparent 0%, #7a5c28 15%, #c9a84c 50%, #7a5c28 85%, transparent 100%)',
        }}
      />

      {/* ── Bottom gold border ── */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.12 }}
        style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
          height: 2,
          transformOrigin: 'center',
          background:
            'linear-gradient(90deg, transparent 0%, #7a5c28 15%, #c9a84c 50%, #7a5c28 85%, transparent 100%)',
        }}
      />

      {/* ── Corner brackets ── */}
      {[
        { top: 18, left: 18 },
        { top: 18, right: 18 },
        { bottom: 18, left: 18 },
        { bottom: 18, right: 18 },
      ].map((pos, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 + i * 0.07, duration: 0.5 }}
          style={{
            position: 'absolute',
            width: 30,
            height: 30,
            borderStyle: 'solid',
            borderColor: 'rgba(180, 140, 55, 0.55)',
            borderTopWidth:    pos.top    != null ? 2 : 0,
            borderBottomWidth: pos.bottom != null ? 2 : 0,
            borderLeftWidth:   pos.left   != null ? 2 : 0,
            borderRightWidth:  pos.right  != null ? 2 : 0,
            ...pos,
          }}
        />
      ))}

      {/* ══════════════════════════════════
              CENTER CARD
      ══════════════════════════════════ */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 0,
          textAlign: 'center',
          /* keep it off the edges on small screens */
          padding: '0 24px',
          maxWidth: 680,
          width: '100%',
        }}
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -24, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'relative', marginBottom: 22 }}
        >
          {/* warm radial glow */}
          <motion.div
            animate={{ opacity: [0.1, 0.28, 0.1], scale: [1, 1.18, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              inset: '-60%',
              background:
                'radial-gradient(ellipse at center, rgba(180,140,55,0.22) 0%, transparent 65%)',
              borderRadius: '50%',
              pointerEvents: 'none',
            }}
          />
          <img
            src={buildtectureLogo}
            alt="Buildtecture"
            style={{
              width: 'clamp(90px, 9vw, 120px)',
              height: 'auto',
              display: 'block',
              position: 'relative',
              zIndex: 1,
              filter:
                'brightness(1.08) drop-shadow(0 0 20px rgba(180,140,55,0.3))',
            }}
            draggable={false}
          />
        </motion.div>

        {/* BUILDTECTURE */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.7, ease: 'easeOut' }}
          style={{
            margin: 0,
            color: '#ffffff',
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(22px, 4.5vw, 52px)',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            lineHeight: 1,
          }}
        >
          BUILDTECTURE
        </motion.h1>

        {/* Gold underline */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.72, duration: 0.65, ease: 'easeOut' }}
          style={{
            width: 'clamp(130px, 17vw, 230px)',
            height: 2,
            margin: '14px auto 15px',
            transformOrigin: 'center',
            background:
              'linear-gradient(90deg, transparent, #c9a84c 30%, #e8c96a 50%, #c9a84c 70%, transparent)',
          }}
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.92, duration: 0.6 }}
          style={{
            margin: 0,
            color: 'rgba(255,255,255,0.42)',
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 300,
            fontSize: 'clamp(9px, 1.2vw, 12px)',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
          }}
        >
          YOU DREAM IT, WE BUILD IT
        </motion.p>

        {/* Thin separator line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.1, duration: 0.55, ease: 'easeOut' }}
          style={{
            width: 'clamp(100px, 13vw, 170px)',
            height: 1,
            margin: '14px auto 26px',
            transformOrigin: 'center',
            background:
              'linear-gradient(90deg, transparent, rgba(180,140,55,0.55), transparent)',
          }}
        />

        {/* Three pulsing dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.28, duration: 0.45 }}
          style={{ display: 'flex', gap: 9, alignItems: 'center' }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{
                opacity: [0.22, 1, 0.22],
                scale: [0.75, 1.25, 0.75],
              }}
              transition={{
                duration: 1.1,
                delay: i * 0.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#c9a84c',
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* ── Bottom: ARCHITECTURE · INTERIOR DESIGN · CONSTRUCTION ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.7 }}
        style={{
          position: 'absolute',
          bottom: 26,
          left: 0,
          right: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
        }}
      >
        {['ARCHITECTURE', 'INTERIOR DESIGN', 'CONSTRUCTION'].map((label, i) => (
          <span
            key={label}
            style={{ display: 'flex', alignItems: 'center', gap: 10 }}
          >
            <span
              style={{
                color: 'rgba(255,255,255,0.18)',
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 300,
                fontSize: 9,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
              }}
            >
              {label}
            </span>
            {i < 2 && (
              <span
                style={{
                  color: 'rgba(180,140,55,0.45)',
                  fontSize: 11,
                  lineHeight: 1,
                }}
              >
                ·
              </span>
            )}
          </span>
        ))}
      </motion.div>
    </motion.div>
  )
}
