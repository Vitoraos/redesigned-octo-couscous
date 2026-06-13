'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!email.trim()) newErrors.email = 'Email is required'
    if (!password.trim()) newErrors.password = 'Password is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))

    const mockUser = { name: 'James Administrator', email, role: 'owner' as const }
    sessionStorage.setItem('admin_user', JSON.stringify(mockUser))
    window.location.href = '/admin/dashboard'
  }

  return (
    <main className="min-h-screen bg-dr-navy-deep flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="font-display text-3xl text-dr-cream mb-2">Diamond Residence</h1>
          <p className="font-ui text-sm text-dr-cream/60">Staff Portal</p>
        </div>

        <div className="rounded-dr-lg bg-white p-8">
          <h2 className="font-display text-xl text-dr-navy mb-6">Sign In</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email Address"
              type="email"
              placeholder="you@diamondresidence.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              error={errors.email}
            />

            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              error={errors.password}
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              isLoading={isLoading}
            >
              Sign In
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-dr-border">
            <p className="font-ui text-xs text-dr-ink-light text-center">
              Demo: any email / any password
            </p>
          </div>
        </div>

        <p className="text-center mt-8">
          <a href="/" className="font-ui text-sm text-dr-cream/60 hover:text-dr-gold transition-colors">
            ← Back to website
          </a>
        </p>
      </div>
    </main>
  )
}
