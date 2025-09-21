import React from 'react'
import { 
  BarChart3, 
  Database, 
  TrendingUp, 
  Target, 
  Settings, 
  User,
  Crown,
  Home
} from 'lucide-react'

const Sidebar = ({ activeView, setActiveView, user }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'connections', label: 'Data Sources', icon: Database },
    { id: 'benchmarking', label: 'Market Trends', icon: TrendingUp },
    { id: 'actions', label: 'Action Hub', icon: Target },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <div className="w-64 bg-surface border-r border-surface-light flex flex-col">
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 gradient-card rounded-lg flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-text-primary">PulseLens Pro</h1>
            <p className="text-xs text-text-secondary">AI-Powered Analytics</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveView(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-left transition-colors ${
                    activeView === item.id
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface-light'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-surface-light">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-text-primary">{user.email}</p>
            <div className="flex items-center space-x-1">
              <Crown className="w-3 h-3 text-accent" />
              <p className="text-xs text-text-secondary capitalize">{user.planTier} Plan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar