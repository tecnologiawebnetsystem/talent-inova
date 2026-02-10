"use client"

import { useId } from "react"

interface TalentInovaLogoProps {
  variant?: "full" | "icon" | "text" | "minimal"
  size?: "sm" | "md" | "lg" | "xl"
  glow?: boolean
  className?: string
}

const sizeMap = {
  sm: { icon: 32, text: "text-lg" },
  md: { icon: 40, text: "text-xl" },
  lg: { icon: 56, text: "text-3xl" },
  xl: { icon: 80, text: "text-5xl" },
}

export function TalentInovaLogo({ variant = "full", size = "md", glow = false, className = "" }: TalentInovaLogoProps) {
  const uid = useId()
  const s = sizeMap[size]
  const hexId = `hexGrad-${uid}`
  const dotId = `dotGrad-${uid}`

  const LogoIcon = () => (
    <svg
      width={s.icon}
      height={s.icon}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={glow ? "glow-red" : ""}
    >
      <defs>
        <linearGradient id={hexId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id={dotId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>
      {/* Hexagon shape */}
      <path
        d="M40 4L72.5 22.75V60.25L40 79L7.5 60.25V22.75L40 4Z"
        fill={`url(#${hexId})`}
        stroke="#0a0a0a"
        strokeWidth="1"
      />
      {/* T letter */}
      <path
        d="M24 24H56V32H44V58H36V32H24V24Z"
        fill="#ffffff"
      />
      {/* Connection dots - Inova concept */}
      <circle cx="14" cy="14" r="4" fill={`url(#${dotId})`} />
      <circle cx="66" cy="14" r="4" fill={`url(#${dotId})`} />
      <circle cx="14" cy="66" r="3" fill={`url(#${dotId})`} opacity="0.7" />
      <circle cx="66" cy="66" r="3" fill={`url(#${dotId})`} opacity="0.7" />
      {/* Connection lines */}
      <line x1="18" y1="14" x2="24" y2="24" stroke={`url(#${dotId})`} strokeWidth="1" opacity="0.5" />
      <line x1="62" y1="14" x2="56" y2="24" stroke={`url(#${dotId})`} strokeWidth="1" opacity="0.5" />
    </svg>
  )

  const LogoText = () => (
    <div className="flex flex-col">
      <span className={`${s.text} font-bold tracking-tight leading-none font-heading text-gradient`}>
        Talent
      </span>
      <span className={`${s.text} font-bold tracking-tight leading-none font-heading text-gradient-blue`}>
        Inova
      </span>
    </div>
  )

  if (variant === "icon") {
    return (
      <div className={className}>
        <LogoIcon />
      </div>
    )
  }

  if (variant === "text") {
    return (
      <div className={className}>
        <LogoText />
      </div>
    )
  }

  if (variant === "minimal") {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <LogoIcon />
        <span className={`${s.text} font-bold tracking-tight font-heading text-foreground`}>
          TI
        </span>
      </div>
    )
  }

  // variant === "full"
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <LogoIcon />
      <LogoText />
    </div>
  )
}
