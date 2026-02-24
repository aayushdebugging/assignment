# FARLABS - Node Operator Dashboard

A modern, dark-themed dashboard application for monitoring and managing node performance with real-time metrics and analytics.

## Overview

FARLABS Node Operator Dashboard is a Next.js-based web application that provides comprehensive monitoring capabilities for node operators. The dashboard features real-time metrics, GPU utilization tracking, job analytics, and an intuitive user interface with a resizable sidebar.

## Features

- **Real-time Metrics Dashboard**
  - Session uptime tracking
  - Earnings monitoring
  - Active GPU status
  - Jobs completed tracking

- **Live Performance Metrics**
  - Circular gauges for utilization, temperature, and VRAM usage
  - Color-coded indicators (teal, orange, red)
  - 24-hour average statistics

- **Interactive Charts**
  - Jobs per hour visualization with stepped area charts
  - Purple-blue gradient fills
  - Time-based analytics (24h view)

- **Responsive Design**
  - Desktop: Resizable sidebar with drag-to-resize functionality
  - Mobile: Collapsible sidebar with overlay
  - Adaptive grid layouts

- **Modern UI/UX**
  - Dark theme optimized for extended use
  - Custom typography system
  - Smooth transitions and animations
  - Rounded corners and consistent spacing

## Tech Stack

- **Framework**: Next.js 16.1.6
- **React**: 19.2.4
- **TypeScript**: 5.7.3
- **Styling**: Tailwind CSS 4.2.0
- **Charts**: Recharts 2.15.0
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Resizable Panels**: react-resizable-panels 2.1.7
- **Fonts**: Geist Sans & Geist Mono

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-directory>
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main dashboard page
│   └── globals.css         # Global styles and typography
├── components/
│   ├── dashboard/
│   │   ├── sidebar.tsx     # Resizable navigation sidebar
│   │   ├── header.tsx      # Top header with controls
│   │   ├── metric-card.tsx # Metric display cards
│   │   ├── gauge.tsx       # Circular progress gauges
│   │   └── jobs-chart.tsx  # Jobs visualization chart
│   └── ui/                 # Reusable UI components
├── styles/
│   └── globals.css         # Additional global styles
└── package.json
```

## Typography System

The application uses a custom typography system defined in `app/globals.css`:

### Heading Style (`.text-heading`)
- Font family: Sans-serif (Geist)
- Font weight: Medium (500)
- Font size: 2xl (1.5rem)
- Line height: 2xl (2rem)
- Letter spacing: -2% (-0.02em)

**Usage**: Page titles, card titles, large values

### Body Style (`.text-body`)
- Font family: Sans-serif (Geist)
- Font weight: Medium (500)
- Font size: sm (0.875rem)
- Line height: sm (1.25rem)
- Letter spacing: 0%

**Usage**: Navigation items, button text, labels

### Subtitle Style (`.text-subtitle`)
- Font family: Sans-serif (Geist)
- Font weight: Normal (400)
- Font size: xs (0.75rem)
- Line height: xs (1rem)
- Letter spacing: 0%

**Usage**: Card descriptions, secondary text

## Components

### Sidebar
- Resizable navigation panel (desktop)
- Collapsible overlay (mobile)
- Navigation items: Overview, GPUs, Rewards, Logs, Support
- Account information and version display

### Header
- Node status indicator with green pulse animation
- Control buttons: Restart, Pause node
- Responsive menu toggle for mobile

### MetricCard
- Displays key metrics with title, value, and description
- Rounded corners (xl)
- Dark card background with subtle borders

### CircularGauge
- Circular progress indicator
- Color themes: teal, orange, red
- Percentage display with label and subtitle
- Smooth animations

### JobsChart
- Stepped area chart showing jobs per hour
- Purple-blue gradient fill
- 24-hour time range
- Custom axis formatting

## Color Scheme

- **Background**: `#0f0f0f` (main), `#1a1a1a` (cards)
- **Borders**: `#2a2a2a`
- **Text**: `#ffffff` (primary), `#a0a0a0` (secondary)
- **Accents**: 
  - Teal: `#22d3ee`
  - Orange: `#f97316`
  - Red: `#ef4444`
  - Purple: `#8b5cf6` (charts)

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Code Style

- TypeScript for type safety
- Tailwind CSS for styling
- Component-based architecture
- Client components marked with `'use client'`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Private - All rights reserved

## Version

1.0.0 - Build date: 1 Feb, 2026

---

Built with ❤️ using Next.js and React
