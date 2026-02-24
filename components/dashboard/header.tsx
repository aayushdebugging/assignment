import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
  sidebarOpen: boolean;
}

export function Header({ onMenuClick, sidebarOpen }: HeaderProps) {
  return (
    <header className="bg-[#0f0f0f] border-b border-[#2a2a2a] px-3 sm:px-6 py-3 sm:py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            className="lg:hidden text-gray-400 hover:text-white hover:bg-[#2a2a2a]"
          >
            <Menu className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-body text-gray-400">Node running</span>
          </div>
        </div>
        <div className="flex gap-2 sm:gap-3">
          <Button
            variant="outline"
            size="sm"
            className="bg-[#1a1a1a] border-[#2a2a2a] !text-white hover:bg-[#2a2a2a] hover:!text-white text-body rounded-lg"
          >
            Restart
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="bg-[#1a1a1a] border-[#2a2a2a] !text-white hover:bg-[#2a2a2a] hover:!text-white text-body rounded-lg"
          >
            Pause node
          </Button>
        </div>
      </div>
    </header>
  );
}
