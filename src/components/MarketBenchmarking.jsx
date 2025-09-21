import React, { useState } from 'react'
import { TrendingUp, Award, AlertTriangle, Info } from 'lucide-react'
import ChartCard from './ChartCard'

const MarketBenchmarking = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('saas')
  const [selectedSegment, setSelectedSegment] = useState('mid-market')

  const industries = [
    { value: 'saas', label: 'SaaS' },
    { value: 'ecommerce', label: 'E-commerce' },
    { value: 'fintech', label: 'FinTech' },
    { value: 'healthcare', label: 'HealthTech' }
  ]

  const segments = [
    { value: 'startup', label: 'Startup' },
    { value: 'mid-market', label: 'Mid-Market' },
    { value: 'enterprise', label: 'Enterprise' }
  ]

  const benchmarks = [
    {
      metric: 'Customer Acquisition Cost',
      yourValue: '$245',
      industryAvg: '$312',
      percentile: 75,
      trend: 'positive',
      insight: 'Your CAC is 21% below industry average'
    },
    {
      metric: 'Monthly Churn Rate',
      yourValue: '3.2%',
      industryAvg: '4.1%',
      percentile: 78,
      trend: 'positive',
      insight: '22% better retention than peers'
    },
    {
      metric: 'Net Revenue Retention',
      yourValue: '108%',
      industryAvg: '115%',
      percentile: 45,
      trend: 'negative',
      insight: '6% below industry standard'
    },
    {
      metric: 'Time to Value',
      yourValue: '14 days',
      industryAvg: '12 days',
      percentile: 35,
      trend: 'negative',
      insight: 'Onboarding takes 17% longer'
    },
    {
      metric: 'Product-Market Fit Score',
      yourValue: '42%',
      industryAvg: '38%',
      percentile: 65,
      trend: 'positive',
      insight: '11% above market average'
    },
    {
      metric: 'Annual Growth Rate',
      yourValue: '128%',
      industryAvg: '95%',
      percentile: 85,
      trend: 'positive',
      insight: 'Growing 35% faster than peers'
    }
  ]

  const getPercentileColor = (percentile) => {
    if (percentile >= 75) return 'text-success'
    if (percentile >= 50) return 'text-warning'
    return 'text-danger'
  }

  const getTrendIcon = (trend) => {
    return trend === 'positive' ? 
      <TrendingUp className="w-4 h-4 text-success" /> : 
      <AlertTriangle className="w-4 h-4 text-danger" />
  }

  const competitorData = [
    { name: 'Competitor A', marketShare: '24%', growth: '+15%', funding: '$50M' },
    { name: 'Competitor B', marketShare: '18%', growth: '+22%', funding: '$75M' },
    { name: 'Competitor C', marketShare: '16%', growth: '+8%', funding: '$120M' },
    { name: 'Your Company', marketShare: '12%', growth: '+28%', funding: '$25M' }
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Market Benchmarking</h1>
          <p className="text-text-secondary mt-1">Compare your performance against industry standards</p>
        </div>
        
        <div className="mt-4 lg:mt-0 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
          <select 
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
            className="px-3 py-2 bg-surface border border-surface-light rounded-lg text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {industries.map(industry => (
              <option key={industry.value} value={industry.value}>{industry.label}</option>
            ))}
          </select>
          
          <select 
            value={selectedSegment}
            onChange={(e) => setSelectedSegment(e.target.value)}
            className="px-3 py-2 bg-surface border border-surface-light rounded-lg text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {segments.map(segment => (
              <option key={segment.value} value={segment.value}>{segment.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Key Benchmarks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {benchmarks.map((benchmark, index) => (
          <div key={index} className="bg-surface rounded-lg p-4 shadow-card border border-surface-light">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold text-text-primary text-sm">{benchmark.metric}</h3>
              {getTrendIcon(benchmark.trend)}
            </div>
            
            <div className="space-y-2">
              <div className="flex items-baseline space-x-2">
                <span className="text-xl font-bold text-text-primary">{benchmark.yourValue}</span>
                <span className="text-sm text-text-secondary">vs {benchmark.industryAvg}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-surface-light rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getPercentileColor(benchmark.percentile).replace('text-', 'bg-')}`}
                    style={{ width: `${benchmark.percentile}%` }}
                  />
                </div>
                <span className={`text-xs font-medium ${getPercentileColor(benchmark.percentile)}`}>
                  {benchmark.percentile}th
                </span>
              </div>
              
              <p className="text-xs text-text-secondary">{benchmark.insight}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <ChartCard
          title="Performance vs Industry"
          description="Your metrics compared to industry benchmarks"
          type="radar"
        />
        
        <div className="bg-surface rounded-lg p-6 shadow-card border border-surface-light">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Competitive Landscape</h3>
          <div className="space-y-3">
            {competitorData.map((competitor, index) => (
              <div key={index} className={`p-3 rounded-lg ${
                competitor.name === 'Your Company' ? 'bg-primary bg-opacity-20 border border-primary' : 'bg-surface-light'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {competitor.name === 'Your Company' && <Award className="w-4 h-4 text-primary" />}
                    <span className={`font-medium ${
                      competitor.name === 'Your Company' ? 'text-primary' : 'text-text-primary'
                    }`}>
                      {competitor.name}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-text-secondary">{competitor.marketShare}</span>
                    <span className={competitor.growth.startsWith('+') ? 'text-success' : 'text-danger'}>
                      {competitor.growth}
                    </span>
                    <span className="text-text-secondary">{competitor.funding}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Market Opportunities */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-surface-light">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Market Opportunities</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-success bg-opacity-10 border border-success rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-4 h-4 text-success" />
              <h4 className="font-semibold text-success">High Growth Segment</h4>
            </div>
            <p className="text-sm text-text-secondary mb-2">Enterprise market growing 45% YoY</p>
            <p className="text-xs text-text-secondary">Opportunity: $2.3M ARR potential</p>
          </div>
          
          <div className="p-4 bg-warning bg-opacity-10 border border-warning rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-warning" />
              <h4 className="font-semibold text-warning">Competitive Gap</h4>
            </div>
            <p className="text-sm text-text-secondary mb-2">Mobile experience lagging peers</p>
            <p className="text-xs text-text-secondary">Risk: 15% market share loss</p>
          </div>
          
          <div className="p-4 bg-primary bg-opacity-10 border border-primary rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Info className="w-4 h-4 text-primary" />
              <h4 className="font-semibold text-primary">Emerging Trend</h4>
            </div>
            <p className="text-sm text-text-secondary mb-2">AI features adoption +150%</p>
            <p className="text-xs text-text-secondary">Opportunity: First-mover advantage</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MarketBenchmarking