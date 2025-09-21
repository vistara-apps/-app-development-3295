import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const MetricCard = ({ title, value, change, trend, icon: Icon, period }) => {
  const isPositive = trend === 'positive'
  
  return (
    <div className="bg-surface rounded-lg p-4 shadow-card border border-surface-light">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
          isPositive ? 'bg-success bg-opacity-20' : 'bg-danger bg-opacity-20'
        }`}>
          <Icon className={`w-5 h-5 ${isPositive ? 'text-success' : 'text-danger'}`} />
        </div>
        <div className={`flex items-center space-x-1 text-sm ${
          isPositive ? 'text-success' : 'text-danger'
        }`}>
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span className="font-medium">{change}</span>
        </div>
      </div>
      
      <div>
        <h3 className="text-2xl font-bold text-text-primary mb-1">{value}</h3>
        <p className="text-sm text-text-secondary">{title}</p>
        <p className="text-xs text-text-secondary mt-1">{period}</p>
      </div>
    </div>
  )
}

export default MetricCard