import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    label: string;
    isPositive?: boolean;
  };
  iconColor?: string;
}

export default function StatsCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  iconColor = "text-primary" 
}: StatsCardProps) {
  return (
    <Card data-testid={`stats-card-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted-foreground text-sm">{title}</p>
            <p className="text-3xl font-bold text-card-foreground" data-testid={`stats-value-${title.toLowerCase().replace(/\s+/g, '-')}`}>
              {value}
            </p>
          </div>
          <div className={`w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center`}>
            <Icon className={`h-6 w-6 ${iconColor}`} />
          </div>
        </div>
        {trend && (
          <div className="mt-4 flex items-center space-x-2">
            <span className={`text-sm ${trend.isPositive !== false ? 'text-green-600' : 'text-red-600'}`}>
              {trend.isPositive !== false ? '↗' : '↘'} {trend.value}
            </span>
            <span className="text-muted-foreground text-sm">{trend.label}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
