import { Card } from '@/components/ui/card';

interface MetricCardProps {
  title: string;
  value: string;
  description: string;
}

export function MetricCard({ title, value, description }: MetricCardProps) {
  return (
    <Card className="bg-[#1a1a1a] border-[#2a2a2a] p-5 sm:p-6 rounded-xl">
      <div className="space-y-2">
        <h3 className="text-body text-white">{title}</h3>
        <div className="text-heading text-white font-semibold">{value}</div>
        <p className="text-subtitle text-gray-400">{description}</p>
      </div>
    </Card>
  );
}
