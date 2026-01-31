import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type CreateHistoryRequest } from "@shared/routes";

export function useHistory(search?: string, limit: number = 50) {
  // Construct query string manually since useQuery expects a function
  // We include params in the queryKey to trigger refetches
  return useQuery({
    queryKey: [api.history.list.path, search, limit],
    queryFn: async () => {
      const url = new URL(api.history.list.path, window.location.origin);
      if (search) url.searchParams.append("search", search);
      if (limit) url.searchParams.append("limit", limit.toString());

      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch history");
      return api.history.list.responses[200].parse(await res.json());
    },
  });
}

export function useAddHistory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateHistoryRequest) => {
      const res = await fetch(api.history.create.path, {
        method: api.history.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Failed to record history");
      }
      return api.history.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      // Invalidate silently - we don't need to toast every history entry
      queryClient.invalidateQueries({ queryKey: [api.history.list.path] });
    },
  });
}

export function useClearHistory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.history.clear.path, { 
        method: api.history.clear.method 
      });
      
      if (!res.ok) throw new Error("Failed to clear history");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.history.list.path] });
    },
  });
}
