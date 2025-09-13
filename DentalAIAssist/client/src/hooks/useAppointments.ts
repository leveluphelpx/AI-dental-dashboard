import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Appointment, InsertAppointment, AppointmentWithDetails } from "@shared/schema";

export function useAppointmentsQuery() {
  return useQuery<AppointmentWithDetails[]>({
    queryKey: ["/api/appointments"],
  });
}

export function useTodayAppointmentsQuery() {
  return useQuery<AppointmentWithDetails[]>({
    queryKey: ["/api/appointments/today"],
  });
}

export function useTomorrowAppointmentsQuery() {
  return useQuery<AppointmentWithDetails[]>({
    queryKey: ["/api/appointments/tomorrow"],
  });
}

export function useAppointmentQuery(id: string) {
  return useQuery<AppointmentWithDetails>({
    queryKey: ["/api/appointments", id],
    enabled: !!id,
  });
}

export function useCreateAppointmentMutation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: InsertAppointment) => {
      const response = await apiRequest("POST", "/api/appointments", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/appointments"] });
      queryClient.invalidateQueries({ queryKey: ["/api/appointments/today"] });
      queryClient.invalidateQueries({ queryKey: ["/api/appointments/tomorrow"] });
    },
  });
}

export function useUpdateAppointmentMutation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertAppointment> }) => {
      const response = await apiRequest("PATCH", `/api/appointments/${id}`, data);
      return response.json();
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["/api/appointments"] });
      queryClient.invalidateQueries({ queryKey: ["/api/appointments", id] });
      queryClient.invalidateQueries({ queryKey: ["/api/appointments/today"] });
      queryClient.invalidateQueries({ queryKey: ["/api/appointments/tomorrow"] });
    },
  });
}

export function useDeleteAppointmentMutation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest("DELETE", `/api/appointments/${id}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/appointments"] });
      queryClient.invalidateQueries({ queryKey: ["/api/appointments/today"] });
      queryClient.invalidateQueries({ queryKey: ["/api/appointments/tomorrow"] });
    },
  });
}
