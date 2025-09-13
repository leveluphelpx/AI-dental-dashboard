import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/Layout";
import StatsCard from "@/components/StatsCard";
import AppointmentTable from "@/components/AppointmentTable";
import TomorrowWidget from "@/components/TomorrowWidget";
import ComplaintsWidget from "@/components/ComplaintsWidget";
import QuickActions from "@/components/QuickActions";
import { Users, UserRound, Calendar, AlertTriangle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface Stats {
  totalPatients: number;
  totalDoctors: number;
  todayAppointments: number;
  activeComplaints: number;
}

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  return (
    <Layout>
      <div className="space-y-8" data-testid="dashboard-content">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="stats-grid">
          {statsLoading ? (
            <>
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-card rounded-xl border p-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-8 w-16" />
                    </div>
                    <Skeleton className="h-12 w-12 rounded-lg" />
                  </div>
                  <div className="mt-4 space-y-1">
                    <Skeleton className="h-3 w-16" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>
              ))}
            </>
          ) : (
            <>
              <StatsCard
                title="Total Patients"
                value={stats?.totalPatients || 0}
                icon={Users}
                trend={{
                  value: "12%",
                  label: "from last month",
                  isPositive: true,
                }}
              />
              <StatsCard
                title="Total Doctors"
                value={stats?.totalDoctors || 0}
                icon={UserRound}
                iconColor="text-green-600"
                trend={{
                  value: "2",
                  label: "new this month",
                  isPositive: true,
                }}
              />
              <StatsCard
                title="Today's Appointments"
                value={stats?.todayAppointments || 0}
                icon={Calendar}
                iconColor="text-blue-600"
                trend={{
                  value: "3 pending",
                  label: "confirmations",
                }}
              />
              <StatsCard
                title="Active Complaints"
                value={stats?.activeComplaints || 0}
                icon={AlertTriangle}
                iconColor="text-red-600"
                trend={{
                  value: "2 urgent",
                  label: "require attention",
                  isPositive: false,
                }}
              />
            </>
          )}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Appointments Table */}
          <div className="lg:col-span-2">
            <AppointmentTable />
          </div>

          {/* Sidebar Widgets */}
          <div className="space-y-6">
            <TomorrowWidget />
            <ComplaintsWidget />
            <QuickActions />
          </div>
        </div>
      </div>
    </Layout>
  );
}
