import React from 'react'
import { AlertCircle, TrendingUp, Info } from 'lucide-react'

const InsightCard = ({ title, description, type, impact, effort }) => {
  const getTypeIcon = () => {
    switch (type) {
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-warning" />
      case 'positive':
        return <TrendingUp className="w-5 h-5 text-success" />
      default:
        return <Info className="w-5 h-5 text-primary" />
    }
  }

  const getTypeColor = () => {
    switch (type) {
      case 'warning':
        return 'border-warning bg-warning bg-opacity-10'
      case 'positive':
        return 'border-success bg-success bg-opacity-10'
      default:
        return 'border-primary bg-primary bg-opacity-10'
    }
  }

  return (
    <div className={`p-4 rounded-lg border ${getTypeColor()}`}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 mt-0.5">
          {getTypeIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-text-primary mb-1">{title}</h4>
          <p className="text-xs text-text-secondary mb-3 leading-relaxed">{description}</p>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <span className="text-xs text-text-secondary">Impact:</span>
              <span className={`text-xs font-medium ${
                impact === 'High' ? 'text-danger' : 
                impact === 'Medium' ? 'text-warning' : 'text-success'
              }`}>{impact}</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-xs text-text-secondary">Effort:</span>
              <span className={`text-xs font-medium ${
                effort === 'High' ? 'text-danger' : 
                effort === 'Medium' ? 'text-warning' : 'text-success'
              }`}>{effort}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InsightCard