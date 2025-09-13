import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Complaint, InsertComplaint, ComplaintWithPatient } from "@shared/schema";

export function useComplaintsQuery() {
  return useQuery<ComplaintWithPatient[]>({
    queryKey: ["/api/complaints"],
  });
}

export function useActiveComplaintsQuery() {
  return useQuery<ComplaintWithPatient[]>({
    queryKey: ["/api/complaints/active"],
  });
}

export function useComplaintQuery(id: string) {
  return useQuery<ComplaintWithPatient>({
    queryKey: ["/api/complaints", id],
    enabled: !!id,
  });
}

export function useCreateComplaintMutation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: InsertComplaint) => {
      const response = await apiRequest("POST", "/api/complaints", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/complaints"] });
      queryClient.invalidateQueries({ queryKey: ["/api/complaints/active"] });
    },
  });
}

export function useUpdateComplaintMutation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertComplaint> }) => {
      const response = await apiRequest("PATCH", `/api/complaints/${id}`, data);
      return response.json();
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["/api/complaints"] });
      queryClient.invalidateQueries({ queryKey: ["/api/complaints", id] });
      queryClient.invalidateQueries({ queryKey: ["/api/complaints/active"] });
    },
  });
}

export function useDeleteComplaintMutation() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest("DELETE", `/api/complaints/${id}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/complaints"] });
      queryClient.invalidateQueries({ queryKey: ["/api/complaints/active"] });
    },
  });
}
