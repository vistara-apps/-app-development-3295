import React, { useState } from 'react'
import { User, Bell, Shield, CreditCard, Download, Upload } from 'lucide-react'

const Settings = ({ user }) => {
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    weekly: true,
    insights: true
  })

  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: user.email,
    company: 'TechCorp Inc.',
    role: 'Product Manager'
  })

  const planFeatures = {
    basic: ['Up to 2 data sources', 'Basic analytics', 'Weekly reports'],
    pro: ['Up to 10 data sources', 'Advanced analytics', 'Daily reports', 'Market benchmarking', 'AI insights'],
    enterprise: ['Unlimited data sources', 'Custom integrations', 'Real-time reports', 'Dedicated support', 'API access']
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-1">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Settings */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-surface rounded-lg p-6 shadow-card border border-surface-light">
            <div className="flex items-center space-x-3 mb-4">
              <User className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold text-text-primary">Profile Information</h2>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Name</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                    className="w-full px-3 py-2 bg-surface-light border border-surface-light rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Email</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                    className="w-full px-3 py-2 bg-surface-light border border-surface-light rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Company</label>
                  <input
                    type="text"
                    value={profile.company}
                    onChange={(e) => setProfile({...profile, company: e.target.value})}
                    className="w-full px-3 py-2 bg-surface-light border border-surface-light rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Role</label>
                  <input
                    type="text"
                    value={profile.role}
                    onChange={(e) => setProfile({...profile, role: e.target.value})}
                    className="w-full px-3 py-2 bg-surface-light border border-surface-light rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              
              <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-opacity-90 transition-colors">
                Save Changes
              </button>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-surface rounded-lg p-6 shadow-card border border-surface-light">
            <div className="flex items-center space-x-3 mb-4">
              <Bell className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold text-text-primary">Notification Preferences</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-text-primary">Email Notifications</h3>
                  <p className="text-sm text-text-secondary">Receive updates via email</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.email}
                    onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-surface-light peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-text-primary">Push Notifications</h3>
                  <p className="text-sm text-text-secondary">Real-time browser notifications</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.push}
                    onChange={(e) => setNotifications({...notifications, push: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-surface-light peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-text-primary">Weekly Reports</h3>
                  <p className="text-sm text-text-secondary">Summary of your metrics</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.weekly}
                    onChange={(e) => setNotifications({...notifications, weekly: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-surface-light peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-text-primary">AI Insights</h3>
                  <p className="text-sm text-text-secondary">Automated insights and recommendations</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.insights}
                    onChange={(e) => setNotifications({...notifications, insights: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-surface-light peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Data & Privacy */}
          <div className="bg-surface rounded-lg p-6 shadow-card border border-surface-light">
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold text-text-primary">Data & Privacy</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-text-primary">Export Data</h3>
                  <p className="text-sm text-text-secondary">Download your data in JSON format</p>
                </div>
                <button className="px-3 py-2 bg-surface-light text-text-primary rounded-lg text-sm hover:bg-opacity-80 transition-colors flex items-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-text-primary">Import Data</h3>
                  <p className="text-sm text-text-secondary">Upload data from previous exports</p>
                </div>
                <button className="px-3 py-2 bg-surface-light text-text-primary rounded-lg text-sm hover:bg-opacity-80 transition-colors flex items-center space-x-2">
                  <Upload className="w-4 h-4" />
                  <span>Import</span>
                </button>
              </div>
              
              <div className="pt-4 border-t border-surface-light">
                <button className="px-4 py-2 bg-danger text-white rounded-lg text-sm font-medium hover:bg-opacity-90 transition-colors">
                  Delete Account
                </button>
                <p className="text-xs text-text-secondary mt-2">This action cannot be undone.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Current Plan */}
          <div className="bg-surface rounded-lg p-6 shadow-card border border-surface-light">
            <div className="flex items-center space-x-3 mb-4">
              <CreditCard className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold text-text-primary">Current Plan</h2>
            </div>
            
            <div className="text-center mb-4">
              <div className="gradient-card text-white rounded-lg p-4 mb-3">
                <h3 className="text-xl font-bold capitalize">{user.planTier} Plan</h3>
                <p className="text-2xl font-bold mt-1">
                  ${user.planTier === 'basic' ? '29' : user.planTier === 'pro' ? '79' : '199'}/mo
                </p>
              </div>
              
              <ul className="text-sm text-text-secondary space-y-2 text-left">
                {planFeatures[user.planTier]?.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-opacity-90 transition-colors">
                Upgrade Plan
              </button>
              <button className="w-full px-4 py-2 bg-surface-light text-text-primary rounded-lg text-sm hover:bg-opacity-80 transition-colors">
                View Billing
              </button>
            </div>
          </div>

          {/* Usage Stats */}
          <div className="bg-surface rounded-lg p-6 shadow-card border border-surface-light">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Usage This Month</h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-text-secondary">Data Sources</span>
                  <span className="text-text-primary">4/10</span>
                </div>
                <div className="w-full bg-surface-light rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '40%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-text-secondary">API Calls</span>
                  <span className="text-text-primary">8.2K/25K</span>
                </div>
                <div className="w-full bg-surface-light rounded-full h-2">
                  <div className="bg-warning h-2 rounded-full" style={{ width: '33%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-text-secondary">Storage</span>
                  <span className="text-text-primary">2.1GB/10GB</span>
                </div>
                <div className="w-full bg-surface-light rounded-full h-2">
                  <div className="bg-success h-2 rounded-full" style={{ width: '21%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings