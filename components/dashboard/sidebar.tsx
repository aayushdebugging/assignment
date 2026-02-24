'use client';

import { useState } from 'react';

export function Sidebar() {
  const [activeItem, setActiveItem] = useState('Overview');

  return (
    <aside className="w-full bg-[#0a0a0a] border-r border-[#2a2a2a] flex flex-col h-screen">
      {/* Logo */}
      <div className="p-4 sm:p-6 border-b border-[#2a2a2a]">
        <div className="text-heading text-white">
          FARLABS
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 sm:p-4 space-y-1">
        {/* Overview - Active */}
        <button
          onClick={() => setActiveItem('Overview')}
          className={`w-full text-left px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-body transition-colors ${
            activeItem === 'Overview'
              ? 'bg-[#2d2d2d] text-white'
              : 'text-gray-400'
          }`}
        >
          Overview
        </button>

        {/* GPUs */}
        <button
          onClick={() => setActiveItem('GPUs')}
          className={`w-full text-left px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-body transition-colors ${
            activeItem === 'GPUs'
              ? 'bg-[#2d2d2d] text-white'
              : 'text-gray-400'
          }`}
        >
          GPUs
        </button>

        {/* Rewards */}
        <button
          onClick={() => setActiveItem('Rewards')}
          className={`w-full text-left px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-body transition-colors ${
            activeItem === 'Rewards'
              ? 'bg-[#2d2d2d] text-white'
              : 'text-gray-400'
          }`}
        >
          Rewards
        </button>

        {/* Divider */}
        <div className="border-t border-[#2a2a2a] my-2"></div>

        {/* Logs */}
        <button
          onClick={() => setActiveItem('Logs')}
          className={`w-full text-left px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-body transition-colors ${
            activeItem === 'Logs'
              ? 'bg-[#2d2d2d] text-white'
              : 'text-gray-400'
          }`}
        >
          Logs
        </button>

        {/* Support */}
        <button
          onClick={() => setActiveItem('Support')}
          className={`w-full text-left px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-body transition-colors ${
            activeItem === 'Support'
              ? 'bg-[#2d2d2d] text-white'
              : 'text-gray-400'
          }`}
        >
          Support
        </button>

        {/* Log out */}
        <button
          onClick={() => setActiveItem('Log out')}
          className="w-full text-left px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-body text-red-500 transition-colors"
        >
          Log out
        </button>
      </nav>

      {/* Account Section */}
      <div className="p-3 sm:p-4 space-y-2">
        <div className="px-3 sm:px-4 space-y-1">
          <div className="text-white text-body">xxxmorata</div>
          <div className="text-gray-400 text-body">Operator account</div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#2a2a2a] my-2"></div>

        {/* Version Info */}
        <div className="px-3 sm:px-4 space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-white text-body">Version</span>
            <span className="text-white text-body">1.0.0</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-white text-body">Build date</span>
            <span className="text-white text-body">1 Feb, 2026</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
