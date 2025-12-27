'use client'

import { useState } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import ProfileMenu from '@/components/layout/ProfileMenu'
import ModeSelection from '@/components/screens/ModeSelection'
import StudyMode from '@/components/screens/StudyMode'
import ResearchMode1 from '@/components/screens/ResearchMode1'
import ResearchMode2 from '@/components/screens/ResearchMode2'
import LoadingScreen from '@/components/screens/LoadingScreen'

type Screen = 'mode-selection' | 'loading' | 'study' | 'research-1' | 'research-2'

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('mode-selection')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [selectedMode, setSelectedMode] = useState<'study' | 'research' | null>(null)
  const [uploadedPDF, setUploadedPDF] = useState<File | null>(null)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [loadingText, setLoadingText] = useState('')

  const handleModeSelect = (mode: 'study' | 'research') => {
    setSelectedMode(mode)
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.pdf'
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        setUploadedPDF(file)
        startLoading(mode)
      }
    }
    input.click()
  }

  const startLoading = (mode: 'study' | 'research') => {
    setCurrentScreen('loading')
    setLoadingProgress(0)
    setLoadingText('Uploading and processing PDF...')

    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          if (mode === 'study') {
            setCurrentScreen('study')
          } else {
            setCurrentScreen('research-1')
          }
          return 100
        }
        return prev + 2
      })
    }, 50)
  }

  const handleResearchSubmit = () => {
    setCurrentScreen('loading')
    setLoadingProgress(0)
    setLoadingText('Analyzing research paper...')

    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setCurrentScreen('research-2')
          return 100
        }
        return prev + 2
      })
    }, 50)
  }

  const handleNewChat = () => {
    setCurrentScreen('mode-selection')
    setSelectedMode(null)
    setUploadedPDF(null)
  }

  return (
    <div className="flex h-screen bg-background-dark overflow-hidden">
      <Sidebar 
        isOpen={sidebarOpen} 
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        onNewChat={handleNewChat}
      />

      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="h-14 bg-background-card border-b border-primary-dark/50 flex items-center justify-between px-6">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-primary-dark/30 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="text-lg font-bold bg-gradient-to-r from-primary-accent to-secondary-accent bg-clip-text text-transparent">
            StudyVerse AI
          </div>

          <ProfileMenu />
        </div>

        {/* Screen Content */}
        <div className="flex-1 overflow-hidden">
          {currentScreen === 'mode-selection' && (
            <ModeSelection onModeSelect={handleModeSelect} />
          )}
          
          {currentScreen === 'loading' && (
            <LoadingScreen progress={loadingProgress} text={loadingText} />
          )}
          
          {currentScreen === 'study' && (
            <StudyMode pdfName={uploadedPDF?.name || 'Document.pdf'} />
          )}
          
          {currentScreen === 'research-1' && (
            <ResearchMode1 
              pdfName={uploadedPDF?.name || 'Research.pdf'} 
              onSubmit={handleResearchSubmit}
            />
          )}
          
          {currentScreen === 'research-2' && (
            <ResearchMode2 pdfName={uploadedPDF?.name || 'Research.pdf'} />
          )}
        </div>
      </div>
    </div>
  )
}
