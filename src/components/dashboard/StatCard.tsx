import React from 'react'

interface StatCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  color: string
  trend?: string
}

export default function StatCard({ title, value, icon, color, trend }: StatCardProps) {
  return (
    <div className="bg-background-card rounded-xl shadow-sm border border-primary-dark/50 p-5 hover:shadow-md hover:border-primary-accent/50 transition-all animate-slide-up">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center text-white`}>
          {icon}
        </div>
      </div>
      <h3 className="text-gray-400 text-sm font-medium mb-1">{title}</h3>
      <p className="text-2xl font-bold text-gray-100 mb-2">{value}</p>
      {trend && (
        <p className="text-sm text-secondary-accent font-medium">{trend}</p>
      )}
    </div>
  )
}
