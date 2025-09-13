import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Doctor, InsertDoctor } from "@shared/schema";

export function useDoctorsQuery() {
  return useQuery<Doctor[]>({
    queryKey: ["/api/doctors"],
  });
}

export function useDoctorQuery(id: string) {
  return useQuery<Doctor>({
    queryKey: ["/api/doctors", id],
    enabled: !!id,
  });
}

export function useCreateDoctorMutation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: InsertDoctor) => {
      const response = await apiRequest("POST", "/api/doctors", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/doctors"] });
    },
  });
}

export function useUpdateDoctorMutation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertDoctor> }) => {
      const response = await apiRequest("PATCH", `/api/doctors/${id}`, data);
      return response.json();
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["/api/doctors"] });
      queryClient.invalidateQueries({ queryKey: ["/api/doctors", id] });
    },
  });
}

export function useDeleteDoctorMutation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest("DELETE", `/api/doctors/${id}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/doctors"] });
    },
  });
}
