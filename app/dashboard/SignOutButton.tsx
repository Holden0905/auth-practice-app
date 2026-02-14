'use client'

import { useRouter } from 'next/navigation'

export default function SignOutButton() {
  const router = useRouter()

  async function handleSignOut() {
    await fetch('/auth/signout', { method: 'POST' })
    router.push('/login')
    router.refresh()
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      className="px-4 py-2 text-sm font-medium text-white bg-white/20 rounded-md hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-pes-lime focus:ring-offset-2 focus:ring-offset-pes-dark transition-colors"
      aria-label="Sign out"
    >
      Sign out
    </button>
  )
}
