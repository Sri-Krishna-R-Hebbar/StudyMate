'use client'

import { useState } from 'react'
import { BookOpen, Clock, Flame, TrendingUp, FileText, Calendar, ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/layout/Sidebar'
import ProfileMenu from '@/components/layout/ProfileMenu'
import StatCard from '@/components/dashboard/StatCard'
import ProgressChart from '@/components/dashboard/ProgressChart'
import TopicProgress from '@/components/dashboard/TopicProgress'
import ActivityCalendar from '@/components/dashboard/ActivityCalendar'

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const router = useRouter()

  const stats = {
    pdfsUploaded: 24,
    studySessions: 156,
    hoursSpent: 87.5,
    currentStreak: 12
  }

  const topicProgress = [
    { topic: 'Machine Learning', progress: 85, color: '#7C3AED' },
    { topic: 'Data Structures', progress: 72, color: '#10B981' },
    { topic: 'Quantum Physics', progress: 65, color: '#7CC6FE' },
    { topic: 'Calculus', progress: 90, color: '#F59E0B' },
    { topic: 'Biology', progress: 58, color: '#EF4444' },
  ]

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
            Dashboard
          </div>

          <ProfileMenu />
        </div>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto scrollbar-thin p-6">
          <div className="max-w-7xl mx-auto">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
              <StatCard
                title="PDFs Uploaded"
                value={stats.pdfsUploaded}
                icon={<FileText className="w-5 h-5" />}
                color="bg-primary-accent"
                trend="+3 this week"
              />
              <StatCard
                title="Study Sessions"
                value={stats.studySessions}
                icon={<BookOpen className="w-5 h-5" />}
                color="bg-secondary-accent"
                trend="+12 this month"
              />
              <StatCard
                title="Hours Spent"
                value={`${stats.hoursSpent}h`}
                icon={<Clock className="w-5 h-5" />}
                color="bg-highlight-blue"
                trend="+5.5h this week"
              />
              <StatCard
                title="Day Streak"
                value={stats.currentStreak}
                icon={<Flame className="w-5 h-5" />}
                color="bg-orange-500"
                trend="Keep it going!"
              />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
              <div className="bg-background-card rounded-xl shadow-sm border border-primary-dark/50 p-5">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-lg font-semibold text-gray-100">
                    Learning Progress
                  </h2>
                  <TrendingUp className="w-5 h-5 text-secondary-accent" />
                </div>
                <ProgressChart />
              </div>

              <div className="bg-background-card rounded-xl shadow-sm border border-primary-dark/50 p-5">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-lg font-semibold text-gray-100">
                    Activity Calendar
                  </h2>
                  <Calendar className="w-5 h-5 text-primary-accent" />
                </div>
                <ActivityCalendar />
              </div>
            </div>

            {/* Topic Progress */}
            <div className="bg-background-card rounded-xl shadow-sm border border-primary-dark/50 p-5">
              <h2 className="text-lg font-semibold text-gray-100 mb-5">
                Topic-wise Progress
              </h2>
              <div className="space-y-4">
                {topicProgress.map((topic, index) => (
                  <TopicProgress
                    key={index}
                    topic={topic.topic}
                    progress={topic.progress}
                    color={topic.color}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
