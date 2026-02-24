'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

// Data points matching the exact stepped pattern from the image
// stepAfter type: draws horizontal line, then vertical jump at the next point
const data = [
  { time: '00:00', jobs: 97.2 },
  { time: '04:00', jobs: 97.2 }, // Horizontal flat segment at 97.2K
  { time: '05:00', jobs: 113.9 }, // Vertical jump up to 113.9K
  { time: '16:00', jobs: 113.9 }, // Horizontal flat segment at 113.9K
  { time: '17:00', jobs: 105.6 }, // Vertical jump down to 105.6K
  { time: '20:00', jobs: 105.6 }, // Horizontal flat segment at 105.6K
  { time: '21:00', jobs: 118.3 }, // Vertical jump up to 118.3K
  { time: '23:00', jobs: 118.3 }, // Horizontal to end at 118.3K
];

// Format Y-axis values with K suffix
const formatYAxis = (value: number) => {
  return `${value.toFixed(1)}K`;
};

// Custom tick formatter for X-axis to show only specific times
const formatXAxis = (tickItem: string) => {
  const mainTimes = ['00:00', '12:00', '23:00'];
  return mainTimes.includes(tickItem) ? tickItem : '';
};

export function JobsChart() {
  return (
    <div className="w-full h-48 sm:h-56 md:h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 20, left: 20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorJobs" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#3730a3" stopOpacity={0.3} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#404040"
            vertical={false}
            opacity={0.5}
          />
          <XAxis
            dataKey="time"
            stroke="#ffffff"
            tick={{ fill: '#ffffff', fontSize: 11 }}
            tickFormatter={formatXAxis}
            ticks={['00:00', '12:00', '23:00']}
            style={{ fontSize: '11px' }}
          />
          <YAxis
            stroke="#ffffff"
            tick={{ fill: '#ffffff', fontSize: 11 }}
            tickFormatter={formatYAxis}
            domain={[85, 125]}
            ticks={[85, 95, 105, 115, 125]}
            style={{ fontSize: '11px' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1a1a1a',
              border: '1px solid #2a2a2a',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#ffffff',
            }}
            labelStyle={{ color: '#fff' }}
            formatter={(value: number) => [`${value.toFixed(1)}K`, 'Jobs']}
          />
          <Area
            type="linear"
            dataKey="jobs"
            stroke="#6366f1"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#colorJobs)"
            connectNulls={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
