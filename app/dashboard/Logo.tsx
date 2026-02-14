'use client'

import { useState } from 'react'

export default function Logo() {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return (
      <span className="text-lg font-bold text-white">
        Proactive Environmental Services
      </span>
    )
  }

  return (
    <img
      src="/Signature.png"
      alt="Proactive Environmental Services"
      className="h-10 w-auto object-contain"
      width={120}
      height={40}
      onError={() => setHasError(true)}
    />
  )
}
