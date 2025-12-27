'use client'

import { useState } from 'react'
import { User, Wallet, History, Shield, Settings, LogOut, ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/layout/Sidebar'
import ProfileMenu from '@/components/layout/ProfileMenu'
import Button from '@/components/ui/Button'
import SessionCard from '@/components/profile/SessionCard'

export default function Profile() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isWalletConnected, setIsWalletConnected] = useState(false)
  const router = useRouter()

  const userInfo = {
    name: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    joinedDate: 'January 2024',
    walletAddress: '0x742d...9f3a'
  }

  const recentSessions = [
    {
      id: 1,
      title: 'Machine Learning Fundamentals',
      date: '2024-12-25',
      duration: '45 min',
      topics: ['Neural Networks', 'Gradient Descent'],
      verified: true
    },
    {
      id: 2,
      title: 'Quantum Computing Basics',
      date: '2024-12-24',
      duration: '32 min',
      topics: ['Qubits', 'Superposition'],
      verified: true
    },
    {
      id: 3,
      title: 'Data Structures Review',
      date: '2024-12-23',
      duration: '58 min',
      topics: ['Trees', 'Graphs', 'Hash Tables'],
      verified: false
    },
  ]

  const handleWalletConnect = () => {
    setIsWalletConnected(!isWalletConnected)
  }

  return (
    <div className="flex h-screen bg-background-dark overflow-hidden">
      <Sidebar 
        isOpen={sidebarOpen} 
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        onNewChat={() => router.push('/')}
      />

      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="h-14 bg-background-card border-b border-primary-dark/50 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-primary-dark/30 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <button
              onClick={() => router.push('/')}
              className="p-2 hover:bg-primary-dark/30 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-gray-300" />
            </button>
          </div>

          <div className="text-lg font-bold bg-gradient-to-r from-primary-accent to-secondary-accent bg-clip-text text-transparent">
            Profile
          </div>

          <ProfileMenu />
        </div>

        {/* Profile Content */}
        <div className="flex-1 overflow-y-auto scrollbar-thin p-6">
          <div className="max-w-6xl mx-auto">
            {/* Profile Header */}
            <div className="bg-background-card rounded-xl shadow-sm border border-primary-dark/50 p-6 mb-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-accent to-secondary-accent flex items-center justify-center text-white text-2xl font-bold">
                    {userInfo.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  
                  <div>
                    <h1 className="text-2xl font-bold text-gray-100 mb-1">
                      {userInfo.name}
                    </h1>
                    <p className="text-gray-400 mb-1 text-sm">{userInfo.email}</p>
                    <p className="text-sm text-gray-500">
                      Member since {userInfo.joinedDate}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" icon={<Settings className="w-4 h-4" />} size="sm">
                    Settings
                  </Button>
                  <Button variant="outline" icon={<LogOut className="w-4 h-4" />} size="sm">
                    Logout
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column */}
              <div className="lg:col-span-1 space-y-5">
                {/* Wallet Connection */}
                <div className="bg-background-card rounded-xl shadow-sm border border-primary-dark/50 p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-full bg-primary-accent/10 flex items-center justify-center">
                      <Wallet className="w-4 h-4 text-primary-accent" />
                    </div>
                    <h2 className="text-base font-semibold text-gray-100">
                      Blockchain Wallet
                    </h2>
                  </div>
                  
                  {isWalletConnected ? (
                    <div>
                      <div className="bg-primary-dark/30 rounded-lg p-3 mb-3">
                        <p className="text-xs text-gray-500 mb-1">Connected Address</p>
                        <p className="font-mono text-sm text-gray-300 break-all">
                          {userInfo.walletAddress}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-secondary-accent text-sm mb-3">
                        <Shield className="w-4 h-4" />
                        <span>Wallet Connected</span>
                      </div>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        size="sm"
                        onClick={handleWalletConnect}
                      >
                        Disconnect Wallet
                      </Button>
                    </div>
                  ) : (
                    <div>
                      <p className="text-gray-400 text-sm mb-4">
                        Connect your MetaMask wallet to save sessions on blockchain
                      </p>
                      <Button 
                        variant="primary" 
                        className="w-full"
                        size="sm"
                        icon={<Wallet className="w-4 h-4" />}
                        onClick={handleWalletConnect}
                      >
                        Connect MetaMask
                      </Button>
                    </div>
                  )}
                </div>

                {/* Stats */}
                <div className="bg-background-card rounded-xl shadow-sm border border-primary-dark/50 p-5">
                  <h2 className="text-base font-semibold text-gray-100 mb-4">
                    Quick Stats
                  </h2>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Total Sessions</span>
                      <span className="text-lg font-bold text-gray-100">156</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Verified Sessions</span>
                      <span className="text-lg font-bold text-secondary-accent">98</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Total Study Time</span>
                      <span className="text-lg font-bold text-primary-accent">87.5h</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Session History */}
              <div className="lg:col-span-2">
                <div className="bg-background-card rounded-xl shadow-sm border border-primary-dark/50 p-5">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-full bg-highlight-blue/10 flex items-center justify-center">
                      <History className="w-4 h-4 text-highlight-blue" />
                    </div>
                    <h2 className="text-lg font-semibold text-gray-100">
                      Study History
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {recentSessions.map((session) => (
                      <SessionCard key={session.id} session={session} />
                    ))}
                  </div>

                  <Button variant="outline" className="w-full mt-5" size="sm">
                    View All Sessions
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
