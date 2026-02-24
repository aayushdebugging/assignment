'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/dashboard/sidebar';
import { Header } from '@/components/dashboard/header';
import { MetricCard } from '@/components/dashboard/metric-card';
import { CircularGauge } from '@/components/dashboard/gauge';
import { JobsChart } from '@/components/dashboard/jobs-chart';
import { Card } from '@/components/ui/card';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable';

function MainContent() {
  return (
    <div className="flex-1 flex flex-col overflow-hidden h-full">
      <Header
        onMenuClick={() => {}}
        sidebarOpen={true}
      />
      <main className="flex-1 overflow-auto p-3 sm:p-4 md:p-6">
        <div className="space-y-6">
          {/* Page Title */}
          <h1 className="text-heading text-white">
            Overview
          </h1>

          {/* Metric Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <MetricCard
              title="Session uptime"
              value="10:20:00"
              description="Resets when you restart the node"
            />
            <MetricCard
              title="Earnings today"
              value="1 247,85 $"
              description="Earnings since local day start"
            />
            <MetricCard
              title="Active GPUs"
              value="1 040 / 1 100"
              description="GPUs currently processing workloads"
            />
            <MetricCard
              title="Jobs today"
              value="67 318"
              description="Completed since local day start"
            />
          </div>

          {/* Live Metrics and Jobs Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Left Column: Gauges */}
            <div className="lg:col-span-1">
              <Card className="bg-[#1a1a1a] border-[#2a2a2a] p-4 sm:p-6">
                <h2 className="text-heading text-white mb-4 sm:mb-6">
                  Live metrics
                </h2>
                <div className="space-y-6 sm:space-y-8">
                  <CircularGauge
                    percentage={43}
                    label="Utilization"
                    subtitle="44.6% avg (24h)"
                    color="teal"
                  />
                  <CircularGauge
                    percentage={59}
                    label="Temperature"
                    subtitle="59.8°C avg (24h)"
                    color="orange"
                  />
                  <CircularGauge
                    percentage={72}
                    label="VRAM usage"
                    subtitle="21385.2 / 29208 GB"
                    color="red"
                  />
                </div>
              </Card>
            </div>

            {/* Right Column: Jobs Chart */}
            <div className="lg:col-span-3">
              <Card className="bg-[#1a1a1a] border-[#2a2a2a] p-4 sm:p-6">
                <h2 className="text-heading text-white mb-4">
                  Jobs per hour (24h)
                </h2>
                <JobsChart />
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-[#0f0f0f]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Desktop: Resizable sidebar */}
      <div className="hidden lg:flex w-full h-full">
        <ResizablePanelGroup direction="horizontal" className="h-full">
          {sidebarOpen && (
            <>
              <ResizablePanel
                defaultSize={15}
                minSize={12}
                maxSize={30}
              >
                <Sidebar />
              </ResizablePanel>
              <ResizableHandle className="w-1 bg-[#2a2a2a] hover:bg-[#3a3a3a] transition-colors" />
            </>
          )}
          <ResizablePanel defaultSize={sidebarOpen ? 85 : 100} minSize={70}>
            <MainContent />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      {/* Mobile: Fixed sidebar */}
      <div
        className={`${
          sidebarOpen ? 'block' : 'hidden'
        } lg:hidden fixed z-40 h-full`}
      >
        <Sidebar />
      </div>

      {/* Mobile: Main content */}
      <div className="flex-1 flex flex-col overflow-hidden lg:hidden">
        <Header
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          sidebarOpen={sidebarOpen}
        />
        <main className="flex-1 overflow-auto p-3 sm:p-4 md:p-6">
          <div className="space-y-6">
            {/* Page Title */}
            <h1 className="text-heading text-white">
              Overview
            </h1>

            {/* Metric Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <MetricCard
                title="Session uptime"
                value="10:20:00"
                description="Resets when you restart the node"
              />
              <MetricCard
                title="Earnings today"
                value="1 247,85 $"
                description="Earnings since local day start"
              />
              <MetricCard
                title="Active GPUs"
                value="1 040 / 1 100"
                description="GPUs currently processing workloads"
              />
              <MetricCard
                title="Jobs today"
                value="67 318"
                description="Completed since local day start"
              />
            </div>

            {/* Live Metrics and Jobs Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 sm:gap-4">
              {/* Left Column: Gauges */}
              <div className="lg:col-span-1">
                <Card className="bg-[#1a1a1a] border-[#2a2a2a] p-4 sm:p-6">
                  <h2 className="text-heading text-white mb-4 sm:mb-6">
                    Live metrics
                  </h2>
                  <div className="space-y-6 sm:space-y-8">
                    <CircularGauge
                      percentage={43}
                      label="Utilization"
                      subtitle="44.6% avg (24h)"
                      color="teal"
                    />
                    <CircularGauge
                      percentage={59}
                      label="Temperature"
                      subtitle="59.8°C avg (24h)"
                      color="orange"
                    />
                    <CircularGauge
                      percentage={72}
                      label="VRAM usage"
                      subtitle="21385.2 / 29208 GB"
                      color="red"
                    />
                  </div>
                </Card>
              </div>

              {/* Right Column: Jobs Chart */}
              <div className="lg:col-span-3">
                <Card className="bg-[#1a1a1a] border-[#2a2a2a] p-4 sm:p-6">
                  <h2 className="text-heading text-white mb-4">
                    Jobs per hour (24h)
                  </h2>
                  <JobsChart />
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
