import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Patient, InsertPatient } from "@shared/schema";

export function usePatientsQuery() {
  return useQuery<Patient[]>({
    queryKey: ["/api/patients"],
  });
}

export function usePatientQuery(id: string) {
  return useQuery<Patient>({
    queryKey: ["/api/patients", id],
    enabled: !!id,
  });
}

export function useCreatePatientMutation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: InsertPatient) => {
      const response = await apiRequest("POST", "/api/patients", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/patients"] });
    },
  });
}

export function useUpdatePatientMutation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertPatient> }) => {
      const response = await apiRequest("PATCH", `/api/patients/${id}`, data);
      return response.json();
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["/api/patients"] });
      queryClient.invalidateQueries({ queryKey: ["/api/patients", id] });
    },
  });
}

export function useDeletePatientMutation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest("DELETE", `/api/patients/${id}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/patients"] });
    },
  });
}
