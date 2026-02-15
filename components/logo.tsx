"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"

interface LogoProps {
  className?: string
  variant?: "default" | "light"
  size?: "sm" | "md" | "lg"
  asLink?: boolean
}

export function Logo({ className = "", variant = "default", size = "md", asLink = true }: LogoProps) {
  const [imageError, setImageError] = useState(false)

  const sizeConfig = {
    sm: { width: 180, height: 57 },
    md: { width: 225, height: 72 },
    lg: { width: 270, height: 87 },
  }

  const config = sizeConfig[size]

  const logoElement = (
    <div className="flex items-center">
      {!imageError ? (
        <Image
          src="/images/hypeskill-logo.png"
          alt="HypeSkill"
          width={config.width}
          height={config.height}
          className="object-contain drop-shadow-sm"
          priority
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="flex items-center">
          <span
            className="font-bold text-black drop-shadow-sm"
            style={{
              fontSize: size === 'sm' ? '30px' : size === 'md' ? '36px' : '42px',
              fontWeight: '700',
              letterSpacing: '-0.025em'
            }}
          >
            HypeSkill
          </span>
        </div>
      )}
    </div>
  )

  if (!asLink) {
    return <div className={`flex items-center shrink-0 ${className}`}>{logoElement}</div>
  }

  return (
    <Link href="/" className={`flex items-center shrink-0 ${className}`}>
      {logoElement}
    </Link>
  )
}