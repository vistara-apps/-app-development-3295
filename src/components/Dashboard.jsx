import React from 'react'
import MetricCard from './MetricCard'
import ChartCard from './ChartCard'
import InsightCard from './InsightCard'
import { TrendingUp, Users, DollarSign, Target, AlertCircle } from 'lucide-react'

const Dashboard = () => {
  const metrics = [
    {
      title: 'Monthly Active Users',
      value: '42.8K',
      change: '+12.5%',
      trend: 'positive',
      icon: Users,
      period: 'vs last month'
    },
    {
      title: 'Revenue Growth',
      value: '$128.4K',
      change: '+8.2%',
      trend: 'positive',
      icon: DollarSign,
      period: 'vs last month'
    },
    {
      title: 'Conversion Rate',
      value: '3.42%',
      change: '-2.1%',
      trend: 'negative',
      icon: Target,
      period: 'vs last month'
    },
    {
      title: 'Market Position',
      value: '#12',
      change: '+3 ranks',
      trend: 'positive',
      icon: TrendingUp,
      period: 'in category'
    }
  ]

  const insights = [
    {
      title: 'High-Priority Action',
      description: 'Mobile conversion rate is 40% below industry average. Focus on mobile UX optimization.',
      type: 'warning',
      impact: 'High',
      effort: 'Medium'
    },
    {
      title: 'Growth Opportunity',
      description: 'Your user engagement metrics exceed 80% of competitors. Consider premium feature expansion.',
      type: 'positive',
      impact: 'High',
      effort: 'Low'
    },
    {
      title: 'Market Trend Alert',
      description: 'AI integration adoption in your segment increased 150% this quarter.',
      type: 'neutral',
      impact: 'Medium',
      effort: 'High'
    }
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Operations Dashboard</h1>
          <p className="text-text-secondary mt-1">Real-time insights and market intelligence</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-opacity-90 transition-colors">
            Sync Data Sources
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="User Growth Trend"
          description="Daily active users over the last 30 days"
          type="line"
        />
        <ChartCard
          title="Revenue by Channel"
          description="Revenue distribution across acquisition channels"
          type="bar"
        />
      </div>

      {/* Market Comparison Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <ChartCard
            title="Market Benchmarking"
            description="Your performance vs industry averages"
            type="radar"
          />
        </div>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text-primary">AI-Generated Insights</h3>
          {insights.map((insight, index) => (
            <InsightCard key={index} {...insight} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard