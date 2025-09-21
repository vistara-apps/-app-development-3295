import React, { useEffect, useRef } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line, Bar, Radar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend
)

const ChartCard = ({ title, description, type }) => {
  const generateLineData = () => ({
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Active Users',
        data: [28000, 32000, 38000, 42800],
        borderColor: 'hsl(214, 85%, 55%)',
        backgroundColor: 'hsla(214, 85%, 55%, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  })

  const generateBarData = () => ({
    labels: ['Organic', 'Paid Social', 'Email', 'Direct', 'Referral'],
    datasets: [
      {
        label: 'Revenue ($)',
        data: [45000, 32000, 28000, 18000, 5400],
        backgroundColor: [
          'hsl(214, 85%, 55%)',
          'hsl(270, 70%, 60%)',
          'hsl(13, 99%, 50%)',
          'hsl(142, 76%, 36%)',
          'hsl(38, 92%, 50%)',
        ],
        borderRadius: 8,
      },
    ],
  })

  const generateRadarData = () => ({
    labels: ['User Growth', 'Revenue', 'Engagement', 'Retention', 'Market Share'],
    datasets: [
      {
        label: 'Your Product',
        data: [85, 78, 92, 68, 45],
        borderColor: 'hsl(214, 85%, 55%)',
        backgroundColor: 'hsla(214, 85%, 55%, 0.2)',
        pointBackgroundColor: 'hsl(214, 85%, 55%)',
      },
      {
        label: 'Industry Average',
        data: [70, 75, 65, 72, 60],
        borderColor: 'hsl(210, 10%, 70%)',
        backgroundColor: 'hsla(210, 10%, 70%, 0.2)',
        pointBackgroundColor: 'hsl(210, 10%, 70%)',
      },
    ],
  })

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: 'hsl(210, 10%, 70%)',
          font: {
            size: 12,
          },
        },
      },
    },
    scales: type !== 'radar' ? {
      x: {
        grid: {
          color: 'hsl(210, 20%, 12%)',
        },
        ticks: {
          color: 'hsl(210, 10%, 70%)',
          font: {
            size: 11,
          },
        },
      },
      y: {
        grid: {
          color: 'hsl(210, 20%, 12%)',
        },
        ticks: {
          color: 'hsl(210, 10%, 70%)',
          font: {
            size: 11,
          },
        },
      },
    } : {
      r: {
        grid: {
          color: 'hsl(210, 20%, 12%)',
        },
        pointLabels: {
          color: 'hsl(210, 10%, 70%)',
          font: {
            size: 11,
          },
        },
        ticks: {
          color: 'hsl(210, 10%, 70%)',
          backdropColor: 'transparent',
        },
      },
    },
  }

  const renderChart = () => {
    switch (type) {
      case 'line':
        return <Line data={generateLineData()} options={chartOptions} />
      case 'bar':
        return <Bar data={generateBarData()} options={chartOptions} />
      case 'radar':
        return <Radar data={generateRadarData()} options={chartOptions} />
      default:
        return <Line data={generateLineData()} options={chartOptions} />
    }
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card border border-surface-light">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
        <p className="text-sm text-text-secondary">{description}</p>
      </div>
      <div className="h-64">
        {renderChart()}
      </div>
    </div>
  )
}

export default ChartCard