import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, UserPlus, Download, RefreshCw } from "lucide-react";
import { useLocation } from "wouter";
import { googleSheets } from "@/lib/googleSheets";
import { useToast } from "@/hooks/use-toast";

export default function QuickActions() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleNewAppointment = () => {
    setLocation("/appointments");
  };

  const handleAddPatient = () => {
    setLocation("/patients");
  };

  const handleExportData = async () => {
    try {
      const result = await googleSheets.exportToCsv();
      toast({
        title: result.success ? "Success" : "Error",
        description: result.message,
        variant: result.success ? "default" : "destructive",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to export data",
        variant: "destructive",
      });
    }
  };

  const handleSyncData = async () => {
    try {
      const result = await googleSheets.syncData();
      toast({
        title: result.success ? "Success" : "Error",
        description: result.message,
        variant: result.success ? "default" : "destructive",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to sync data",
        variant: "destructive",
      });
    }
  };

  return (
    <Card data-testid="quick-actions">
      <CardHeader className="pb-3">
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button
          variant="ghost"
          className="w-full flex items-center space-x-3 p-3 text-left hover:bg-accent rounded-lg transition-colors justify-start"
          onClick={handleNewAppointment}
          data-testid="action-new-appointment"
        >
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Plus className="h-4 w-4 text-primary" />
          </div>
          <span className="font-medium text-card-foreground">New Appointment</span>
        </Button>
        
        <Button
          variant="ghost"
          className="w-full flex items-center space-x-3 p-3 text-left hover:bg-accent rounded-lg transition-colors justify-start"
          onClick={handleAddPatient}
          data-testid="action-add-patient"
        >
          <div className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center">
            <UserPlus className="h-4 w-4 text-green-600" />
          </div>
          <span className="font-medium text-card-foreground">Add Patient</span>
        </Button>
        
        <Button
          variant="ghost"
          className="w-full flex items-center space-x-3 p-3 text-left hover:bg-accent rounded-lg transition-colors justify-start"
          onClick={handleExportData}
          data-testid="action-export-data"
        >
          <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center">
            <Download className="h-4 w-4 text-blue-600" />
          </div>
          <span className="font-medium text-card-foreground">Export Data</span>
        </Button>
        
        <Button
          variant="ghost"
          className="w-full flex items-center space-x-3 p-3 text-left hover:bg-accent rounded-lg transition-colors justify-start"
          onClick={handleSyncData}
          data-testid="action-sync-data"
        >
          <div className="w-8 h-8 bg-orange-500/10 rounded-lg flex items-center justify-center">
            <RefreshCw className="h-4 w-4 text-orange-600" />
          </div>
          <span className="font-medium text-card-foreground">Sync Data</span>
        </Button>
      </CardContent>
    </Card>
  );
}
