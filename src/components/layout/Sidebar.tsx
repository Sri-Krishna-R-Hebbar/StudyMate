'use client'

import { Plus, MessageSquare } from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
  onNewChat: () => void
}

export default function Sidebar({ isOpen, onToggle, onNewChat }: SidebarProps) {
  const dummyChats = [
    { id: 1, title: 'Machine Learning Basics', date: '2 hours ago' },
    { id: 2, title: 'Quantum Physics Research', date: 'Yesterday' },
    { id: 3, title: 'Data Structures Study', date: '2 days ago' },
    { id: 4, title: 'Neural Networks', date: '3 days ago' },
  ]

  if (!isOpen) return null

  return (
    <div className="w-72 bg-background-card border-r border-primary-dark/50 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-primary-dark/50">
        <h2 className="text-base font-semibold text-gray-100 mb-3">Chats</h2>
        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary-accent text-white rounded-lg hover:bg-primary-accent/90 transition-colors font-medium text-sm"
        >
          <Plus className="w-4 h-4" />
          New Chat
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
        <p className="text-xs text-gray-500 font-medium mb-3 uppercase tracking-wide">All Chats</p>
        <div className="space-y-2">
          {dummyChats.map((chat) => (
            <button
              key={chat.id}
              className="w-full text-left p-3 rounded-lg hover:bg-primary-dark/30 transition-colors group"
            >
              <div className="flex items-start gap-3">
                <MessageSquare className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-gray-200 truncate group-hover:text-primary-accent">
                    {chat.title}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{chat.date}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div className="p-4 border-t border-primary-dark/50">
        <button className="w-full px-4 py-2.5 bg-primary-dark/50 text-gray-200 rounded-lg hover:bg-primary-dark/70 transition-colors font-medium text-sm">
          Pricing
        </button>
      </div>
    </div>
  )
}
