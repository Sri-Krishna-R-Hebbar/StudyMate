'use client'

import { useState, useRef, useEffect } from 'react'
import { User, LayoutDashboard, LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function ProfileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={menuRef}>
      {/* Profile Icon */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-accent to-secondary-accent flex items-center justify-center text-white hover:scale-105 transition-transform"
      >
        <User className="w-4 h-4" />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-44 bg-background-card rounded-lg shadow-lg border border-primary-dark/50 py-1.5 z-50 animate-fade-in">
          <button
            onClick={() => {
              router.push('/profile')
              setIsOpen(false)
            }}
            className="w-full px-4 py-2 text-left hover:bg-primary-dark/30 flex items-center gap-3 text-gray-200 text-sm"
          >
            <User className="w-4 h-4" />
            Profile
          </button>
          <button
            onClick={() => {
              router.push('/dashboard')
              setIsOpen(false)
            }}
            className="w-full px-4 py-2 text-left hover:bg-primary-dark/30 flex items-center gap-3 text-gray-200 text-sm"
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </button>
          <div className="border-t border-primary-dark/50 my-1"></div>
          <button
            onClick={() => {
              setIsOpen(false)
            }}
            className="w-full px-4 py-2 text-left hover:bg-primary-dark/30 flex items-center gap-3 text-red-400 text-sm"
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </button>
        </div>
      )}
    </div>
  )
}
