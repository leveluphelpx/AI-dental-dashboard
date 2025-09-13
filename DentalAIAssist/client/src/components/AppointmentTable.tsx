import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, Mail, Phone } from "lucide-react";
import { useTodayAppointmentsQuery } from "@/hooks/useAppointments";
import { Skeleton } from "@/components/ui/skeleton";
import type { AppointmentWithDetails } from "@shared/schema";

function getInitials(name: string) {
  return name
    .split(" ")
    .map(part => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function formatTime(timeString: string) {
  // Convert 24-hour format to 12-hour format
  const [hours, minutes] = timeString.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
}

function getStatusColor(status: string) {
  switch (status) {
    case 'confirmed':
      return 'bg-green-100 text-green-600';
    case 'scheduled':
      return 'bg-primary/10 text-primary';
    case 'completed':
      return 'bg-blue-100 text-blue-600';
    case 'cancelled':
      return 'bg-red-100 text-red-600';
    default:
      return 'bg-gray-100 text-gray-600';
  }
}

function AppointmentRow({ appointment }: { appointment: AppointmentWithDetails }) {
  const handleWhatsApp = () => {
    // TODO: Implement WhatsApp integration
    alert("WhatsApp integration will be implemented");
  };

  const handleEmail = () => {
    // TODO: Implement email integration
    alert("Email integration will be implemented");
  };

  const handlePhone = () => {
    // TODO: Implement phone call integration
    alert("Phone call integration will be implemented");
  };

  return (
    <TableRow className="hover:bg-muted/20" data-testid={`appointment-row-${appointment.id}`}>
      <TableCell>
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-primary">
              {getInitials(appointment.patient.name)}
            </span>
          </div>
          <div>
            <p className="font-medium text-card-foreground">{appointment.patient.name}</p>
            <p className="text-sm text-muted-foreground">{appointment.patient.email}</p>
          </div>
        </div>
      </TableCell>
      <TableCell className="text-muted-foreground">
        {appointment.patient.phone}
      </TableCell>
      <TableCell className="text-card-foreground">
        {appointment.doctor.name}
      </TableCell>
      <TableCell>
        <Badge className={getStatusColor(appointment.status || 'scheduled')}>
          {formatTime(appointment.appointmentTime)}
        </Badge>
      </TableCell>
      <TableCell>
        <div className="flex space-x-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={handleWhatsApp}
            className="p-1 text-green-600 hover:bg-green-50"
            data-testid={`whatsapp-${appointment.id}`}
          >
            <MessageCircle className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleEmail}
            className="p-1 text-blue-600 hover:bg-blue-50"
            data-testid={`email-${appointment.id}`}
          >
            <Mail className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={handlePhone}
            className="p-1 text-blue-600 hover:bg-blue-50"
            data-testid={`phone-${appointment.id}`}
          >
            <Phone className="h-4 w-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}

export default function AppointmentTable() {
  const { data: appointments, isLoading, error } = useTodayAppointmentsQuery();

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center text-destructive">
            <p>Failed to load today's appointments</p>
            <p className="text-sm text-muted-foreground mt-2">
              Please check your connection and try again.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="appointments-table">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle>Today's Appointments</CardTitle>
          <Button variant="link" className="text-primary hover:text-primary/80 text-sm font-medium">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {isLoading ? (
          <div className="p-6 space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center space-x-4">
                <Skeleton className="h-8 w-8 rounded-full" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-16" />
                <div className="flex space-x-1">
                  <Skeleton className="h-6 w-6" />
                  <Skeleton className="h-6 w-6" />
                  <Skeleton className="h-6 w-6" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="text-muted-foreground">Patient</TableHead>
                  <TableHead className="text-muted-foreground">Phone</TableHead>
                  <TableHead className="text-muted-foreground">Doctor</TableHead>
                  <TableHead className="text-muted-foreground">Time</TableHead>
                  <TableHead className="text-muted-foreground">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointments && appointments.length > 0 ? (
                  appointments.map((appointment) => (
                    <AppointmentRow key={appointment.id} appointment={appointment} />
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8">
                      <p className="text-muted-foreground">No appointments scheduled for today</p>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
