import React, { useState } from 'react'
import { Database, Plus, CheckCircle, AlertCircle, Clock } from 'lucide-react'

const DataConnections = () => {
  const [connections, setConnections] = useState([
    {
      id: 'conn-001',
      platform: 'Google Analytics',
      status: 'connected',
      lastSync: '2 minutes ago',
      metrics: 'Web Traffic, Conversions',
      logo: '🌐'
    },
    {
      id: 'conn-002',
      platform: 'Amplitude',
      status: 'syncing',
      lastSync: 'In progress...',
      metrics: 'User Events, Funnels',
      logo: '📊'
    },
    {
      id: 'conn-003',
      platform: 'Stripe',
      status: 'connected',
      lastSync: '5 minutes ago',
      metrics: 'Revenue, Subscriptions',
      logo: '💳'
    },
    {
      id: 'conn-004',
      platform: 'Mixpanel',
      status: 'disconnected',
      lastSync: '2 days ago',
      metrics: 'Product Analytics',
      logo: '🔍'
    }
  ])

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="w-5 h-5 text-success" />
      case 'syncing':
        return <Clock className="w-5 h-5 text-warning animate-spin" />
      case 'disconnected':
        return <AlertCircle className="w-5 h-5 text-danger" />
      default:
        return <AlertCircle className="w-5 h-5 text-text-secondary" />
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'connected':
        return 'Connected'
      case 'syncing':
        return 'Syncing'
      case 'disconnected':
        return 'Disconnected'
      default:
        return 'Unknown'
    }
  }

  const availablePlatforms = [
    { name: 'Segment', logo: '🎯', description: 'Customer data platform' },
    { name: 'Salesforce', logo: '☁️', description: 'CRM and sales data' },
    { name: 'HubSpot', logo: '🧲', description: 'Marketing automation' },
    { name: 'Intercom', logo: '💬', description: 'Customer messaging' },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Data Connections</h1>
          <p className="text-text-secondary mt-1">Manage your data sources and integrations</p>
        </div>
        <button className="mt-4 sm:mt-0 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-opacity-90 transition-colors flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Add Connection</span>
        </button>
      </div>

      {/* Connected Sources */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-text-primary">Connected Sources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {connections.map((connection) => (
            <div key={connection.id} className="bg-surface rounded-lg p-4 shadow-card border border-surface-light">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{connection.logo}</div>
                  <div>
                    <h3 className="font-semibold text-text-primary">{connection.platform}</h3>
                    <p className="text-sm text-text-secondary">{connection.metrics}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(connection.status)}
                  <span className={`text-sm font-medium ${
                    connection.status === 'connected' ? 'text-success' :
                    connection.status === 'syncing' ? 'text-warning' : 'text-danger'
                  }`}>
                    {getStatusText(connection.status)}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <p className="text-xs text-text-secondary">Last sync: {connection.lastSync}</p>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 text-xs bg-surface-light text-text-secondary rounded hover:bg-opacity-80 transition-colors">
                    Configure
                  </button>
                  {connection.status === 'disconnected' && (
                    <button className="px-3 py-1 text-xs bg-primary text-white rounded hover:bg-opacity-90 transition-colors">
                      Reconnect
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Available Integrations */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-text-primary">Available Integrations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {availablePlatforms.map((platform, index) => (
            <div key={index} className="bg-surface rounded-lg p-4 shadow-card border border-surface-light hover:border-primary transition-colors cursor-pointer">
              <div className="text-center">
                <div className="text-3xl mb-2">{platform.logo}</div>
                <h3 className="font-semibold text-text-primary mb-1">{platform.name}</h3>
                <p className="text-xs text-text-secondary mb-3">{platform.description}</p>
                <button className="w-full px-3 py-2 text-sm bg-primary text-white rounded hover:bg-opacity-90 transition-colors">
                  Connect
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Data Quality Summary */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-surface-light">
        <h2 className="text-lg font-semibold text-text-primary mb-4">Data Quality Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-success mb-1">94%</div>
            <p className="text-sm text-text-secondary">Data Completeness</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning mb-1">2.1s</div>
            <p className="text-sm text-text-secondary">Avg Sync Latency</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">4/5</div>
            <p className="text-sm text-text-secondary">Active Sources</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DataConnections