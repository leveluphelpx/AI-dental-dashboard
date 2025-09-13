import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, Phone } from "lucide-react";
import { useTomorrowAppointmentsQuery } from "@/hooks/useAppointments";
import { Skeleton } from "@/components/ui/skeleton";

function formatTime(timeString: string) {
  const [hours, minutes] = timeString.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
}

export default function TomorrowWidget() {
  const { data: appointments, isLoading, error } = useTomorrowAppointmentsQuery();

  const handleWhatsApp = (patientName: string) => {
    // TODO: Implement WhatsApp integration
    alert(`WhatsApp contact for ${patientName} will be implemented`);
  };

  const handlePhone = (patientName: string) => {
    // TODO: Implement phone call integration
    alert(`Phone call for ${patientName} will be implemented`);
  };

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center text-destructive">
            <p>Failed to load tomorrow's schedule</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="tomorrow-widget">
      <CardHeader className="pb-3">
        <CardTitle>Tomorrow's Schedule</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading ? (
          <>
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-20" />
                </div>
                <div className="flex space-x-1">
                  <Skeleton className="h-6 w-6" />
                  <Skeleton className="h-6 w-6" />
                </div>
              </div>
            ))}
          </>
        ) : appointments && appointments.length > 0 ? (
          <>
            {appointments.slice(0, 4).map((appointment) => (
              <div 
                key={appointment.id} 
                className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                data-testid={`tomorrow-appointment-${appointment.id}`}
              >
                <div>
                  <p className="font-medium text-card-foreground text-sm">
                    {appointment.patient.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatTime(appointment.appointmentTime)} - {appointment.notes || 'Appointment'}
                  </p>
                </div>
                <div className="flex space-x-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleWhatsApp(appointment.patient.name)}
                    className="p-1 text-green-600 hover:bg-green-50 text-xs"
                    data-testid={`tomorrow-whatsapp-${appointment.id}`}
                  >
                    <MessageCircle className="h-3 w-3" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handlePhone(appointment.patient.name)}
                    className="p-1 text-blue-600 hover:bg-blue-50 text-xs"
                    data-testid={`tomorrow-phone-${appointment.id}`}
                  >
                    <Phone className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
            <Button 
              variant="ghost" 
              className="w-full mt-4 text-center py-2 text-primary hover:bg-primary/5 rounded-lg text-sm font-medium transition-colors"
              data-testid="view-full-schedule"
            >
              View Full Schedule
            </Button>
          </>
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground text-sm">No appointments scheduled for tomorrow</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
