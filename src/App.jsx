import React, { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import DataConnections from './components/DataConnections'
import MarketBenchmarking from './components/MarketBenchmarking'
import ActionPrioritization from './components/ActionPrioritization'
import Settings from './components/Settings'

function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [user, setUser] = useState({
    userId: 'user-001',
    email: 'john@company.com',
    planTier: 'pro',
    createdAt: '2024-01-15'
  })

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'connections':
        return <DataConnections />
      case 'benchmarking':
        return <MarketBenchmarking />
      case 'actions':
        return <ActionPrioritization />
      case 'settings':
        return <Settings user={user} />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen bg-bg">
      <Sidebar activeView={activeView} setActiveView={setActiveView} user={user} />
      <main className="flex-1 overflow-auto">
        {renderActiveView()}
      </main>
    </div>
  )
}

export default App