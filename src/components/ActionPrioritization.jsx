import React, { useState } from 'react'
import { Target, Clock, User, ArrowUp, ArrowDown, Plus, Filter } from 'lucide-react'

const ActionPrioritization = () => {
  const [filter, setFilter] = useState('all')
  const [actions, setActions] = useState([
    {
      id: 'action-001',
      description: 'Optimize mobile checkout flow to reduce cart abandonment',
      priorityScore: 92,
      status: 'in-progress',
      assignedTo: 'Sarah Chen',
      dueDate: '2024-02-15',
      impact: 'High',
      effort: 'Medium',
      category: 'Product',
      insights: ['Mobile conversion 40% below desktop', 'Industry average: 68%']
    },
    {
      id: 'action-002',
      description: 'Launch enterprise sales outreach campaign',
      priorityScore: 88,
      status: 'pending',
      assignedTo: 'Mike Rodriguez',
      dueDate: '2024-02-20',
      impact: 'High',
      effort: 'Low',
      category: 'Growth',
      insights: ['Enterprise segment growing 45% YoY', 'Low current penetration']
    },
    {
      id: 'action-003',
      description: 'Implement AI-powered product recommendations',
      priorityScore: 84,
      status: 'pending',
      assignedTo: 'Alex Kim',
      dueDate: '2024-03-01',
      impact: 'High',
      effort: 'High',
      category: 'Product',
      insights: ['AI adoption +150% in segment', 'Competitor advantage']
    },
    {
      id: 'action-004',
      description: 'Reduce customer onboarding time by 30%',
      priorityScore: 78,
      status: 'pending',
      assignedTo: 'Emma Wilson',
      dueDate: '2024-02-28',
      impact: 'Medium',
      effort: 'Medium',
      category: 'Product',
      insights: ['Time to value 17% above average', 'Churn correlation']
    },
    {
      id: 'action-005',
      description: 'Expand content marketing for SEO',
      priorityScore: 71,
      status: 'completed',
      assignedTo: 'David Park',
      dueDate: '2024-02-10',
      impact: 'Medium',
      effort: 'Low',
      category: 'Marketing',
      insights: ['Organic traffic opportunity', 'Cost-effective acquisition']
    },
    {
      id: 'action-006',
      description: 'A/B test pricing page layout',
      priorityScore: 65,
      status: 'pending',
      assignedTo: 'Lisa Zhang',
      dueDate: '2024-02-25',
      impact: 'Medium',
      effort: 'Low',
      category: 'Growth',
      insights: ['Pricing page bounce rate high', 'Quick win opportunity']
    }
  ])

  const getPriorityColor = (score) => {
    if (score >= 85) return 'text-danger'
    if (score >= 70) return 'text-warning'
    return 'text-success'
  }

  const getPriorityBg = (score) => {
    if (score >= 85) return 'bg-danger'
    if (score >= 70) return 'bg-warning'
    return 'bg-success'
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success text-white'
      case 'in-progress':
        return 'bg-warning text-white'
      case 'pending':
        return 'bg-surface-light text-text-secondary'
      default:
        return 'bg-surface-light text-text-secondary'
    }
  }

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'High':
        return 'text-danger'
      case 'Medium':
        return 'text-warning'
      case 'Low':
        return 'text-success'
      default:
        return 'text-text-secondary'
    }
  }

  const filteredActions = actions.filter(action => {
    if (filter === 'all') return true
    return action.status === filter
  })

  const updateActionStatus = (actionId, newStatus) => {
    setActions(actions.map(action => 
      action.id === actionId ? { ...action, status: newStatus } : action
    ))
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Action Prioritization Hub</h1>
          <p className="text-text-secondary mt-1">AI-powered task prioritization based on data insights</p>
        </div>
        
        <div className="mt-4 lg:mt-0 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 bg-surface border border-surface-light rounded-lg text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Actions</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-opacity-90 transition-colors flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>New Action</span>
          </button>
        </div>
      </div>

      {/* Priority Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-surface rounded-lg p-4 shadow-card border border-surface-light">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-danger bg-opacity-20 rounded-lg flex items-center justify-center">
              <ArrowUp className="w-5 h-5 text-danger" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-text-primary">3</h3>
              <p className="text-sm text-text-secondary">High Priority</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-lg p-4 shadow-card border border-surface-light">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-warning bg-opacity-20 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-warning" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-text-primary">2</h3>
              <p className="text-sm text-text-secondary">In Progress</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-lg p-4 shadow-card border border-surface-light">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success bg-opacity-20 rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-success" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-text-primary">1</h3>
              <p className="text-sm text-text-secondary">Completed</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-lg p-4 shadow-card border border-surface-light">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary bg-opacity-20 rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-text-primary">6</h3>
              <p className="text-sm text-text-secondary">Total Actions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions List */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-text-primary">Prioritized Actions</h2>
        
        <div className="space-y-3">
          {filteredActions
            .sort((a, b) => b.priorityScore - a.priorityScore)
            .map((action) => (
            <div key={action.id} className="bg-surface rounded-lg p-4 shadow-card border border-surface-light">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-3 lg:space-y-0">
                <div className="flex-1">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getPriorityBg(action.priorityScore)} bg-opacity-20`}>
                        <span className={`text-sm font-bold ${getPriorityColor(action.priorityScore)}`}>
                          {action.priorityScore}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-text-primary mb-1">{action.description}</h3>
                      
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(action.status)}`}>
                          {action.status.replace('-', ' ').toUpperCase()}
                        </span>
                        <span className="px-2 py-1 rounded text-xs bg-surface-light text-text-secondary">
                          {action.category}
                        </span>
                        <span className={`text-xs font-medium ${getImpactColor(action.impact)}`}>
                          {action.impact} Impact
                        </span>
                        <span className="text-xs text-text-secondary">
                          {action.effort} Effort
                        </span>
                      </div>
                      
                      <div className="space-y-1">
                        {action.insights.map((insight, index) => (
                          <p key={index} className="text-xs text-text-secondary">• {insight}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 lg:ml-4">
                  <div className="text-sm text-text-secondary">
                    <div className="flex items-center space-x-1">
                      <User className="w-3 h-3" />
                      <span>{action.assignedTo}</span>
                    </div>
                    <div className="flex items-center space-x-1 mt-1">
                      <Clock className="w-3 h-3" />
                      <span>{action.dueDate}</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    {action.status === 'pending' && (
                      <button 
                        onClick={() => updateActionStatus(action.id, 'in-progress')}
                        className="px-3 py-1 text-xs bg-warning text-white rounded hover:bg-opacity-90 transition-colors"
                      >
                        Start
                      </button>
                    )}
                    {action.status === 'in-progress' && (
                      <button 
                        onClick={() => updateActionStatus(action.id, 'completed')}
                        className="px-3 py-1 text-xs bg-success text-white rounded hover:bg-opacity-90 transition-colors"
                      >
                        Complete
                      </button>
                    )}
                    <button className="px-3 py-1 text-xs bg-surface-light text-text-secondary rounded hover:bg-opacity-80 transition-colors">
                      Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-surface-light">
        <h3 className="text-lg font-semibold text-text-primary mb-4">AI-Generated Recommendations</h3>
        <div className="space-y-3">
          <div className="p-3 bg-primary bg-opacity-10 border border-primary rounded-lg">
            <h4 className="font-semibold text-primary text-sm mb-1">Focus Area: Mobile Experience</h4>
            <p className="text-sm text-text-secondary">
              3 high-priority actions relate to mobile optimization. Completing these could improve conversion by 25%.
            </p>
          </div>
          
          <div className="p-3 bg-warning bg-opacity-10 border border-warning rounded-lg">
            <h4 className="font-semibold text-warning text-sm mb-1">Resource Constraint</h4>
            <p className="text-sm text-text-secondary">
              Sarah Chen is assigned to 2 high-priority tasks. Consider redistributing to meet deadlines.
            </p>
          </div>
          
          <div className="p-3 bg-success bg-opacity-10 border border-success rounded-lg">
            <h4 className="font-semibold text-success text-sm mb-1">Quick Wins Available</h4>
            <p className="text-sm text-text-secondary">
              2 low-effort, medium-impact actions can be completed this week for immediate results.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ActionPrioritization