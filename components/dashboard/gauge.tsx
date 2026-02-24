'use client'

interface CircularGaugeProps {
  percentage: number
  label: string
  subtitle: string
  color: 'teal' | 'orange' | 'red'
}

export function CircularGauge({ percentage, label, subtitle, color }: CircularGaugeProps) {
  const circumference = 2 * Math.PI * 45
  const offset = circumference - (percentage / 100) * circumference

  const colorMap = {
    teal: '#22d3ee',
    orange: '#f97316',
    red: '#ef4444',
  }

  return (
    <div className="flex items-center gap-4">
      <div className="relative" style={{ width: '100px', height: '100px' }}>
        <svg width="100" height="100" viewBox="0 0 100 100" className="absolute inset-0">
          <g transform="rotate(-90 50 50)">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#2a2a2a"
              strokeWidth="8"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke={colorMap[color]}
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 0.3s ease' }}
            />
          </g>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center" style={{
          color: '#e8e8e8',
          fontSize: '20px',
          fontWeight: 'bold',
          userSelect: 'none',
          pointerEvents: 'none'
        }}>
          {percentage}%
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-body text-white font-semibold">{label}</p>
        <p className="text-body text-gray-400">{subtitle}</p>
      </div>
    </div>
  )
}
