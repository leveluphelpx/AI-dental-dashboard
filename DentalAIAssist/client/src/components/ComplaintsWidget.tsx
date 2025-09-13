import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useActiveComplaintsQuery } from "@/hooks/useComplaints";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";

function getPriorityColor(priority: string) {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-600 border-red-200';
    case 'medium':
      return 'bg-orange-100 text-orange-600 border-orange-200';
    case 'low':
      return 'bg-yellow-100 text-yellow-600 border-yellow-200';
    default:
      return 'bg-gray-100 text-gray-600 border-gray-200';
  }
}

function truncateText(text: string, maxLength: number = 60) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

export default function ComplaintsWidget() {
  const { data: complaints, isLoading, error } = useActiveComplaintsQuery();

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center text-destructive">
            <p>Failed to load complaints</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="complaints-widget">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle>Recent Complaints</CardTitle>
          <Badge variant="destructive" className="px-2 py-1 text-xs">
            {complaints?.length || 0} Active
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading ? (
          <>
            {[...Array(3)].map((_, i) => (
              <div key={i} className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-16" />
                </div>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-3 w-20" />
              </div>
            ))}
          </>
        ) : complaints && complaints.length > 0 ? (
          <>
            {complaints.slice(0, 3).map((complaint) => (
              <div 
                key={complaint.id} 
                className={`p-3 border rounded-lg ${getPriorityColor(complaint.priority || 'medium')}`}
                data-testid={`complaint-${complaint.id}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">
                    {complaint.patient.name}
                  </span>
                  <span className="text-xs">
                    {formatDistanceToNow(new Date(complaint.createdAt || new Date()), { addSuffix: true })}
                  </span>
                </div>
                <p className="text-sm mb-2">
                  {truncateText(complaint.description || '')}
                </p>
                <Button 
                  variant="link" 
                  className="p-0 h-auto text-xs font-medium"
                  data-testid={`view-complaint-${complaint.id}`}
                >
                  View Details
                </Button>
              </div>
            ))}
            <Button 
              variant="ghost" 
              className="w-full mt-4 text-center py-2 text-primary hover:bg-primary/5 rounded-lg text-sm font-medium transition-colors"
              data-testid="view-all-complaints"
            >
              View All Complaints
            </Button>
          </>
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground text-sm">No active complaints</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
