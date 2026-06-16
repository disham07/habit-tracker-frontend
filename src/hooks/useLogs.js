import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import client from '../api/client'

// Get all logs
export function useLogs() {
  return useQuery({
    queryKey: ['logs'],
    queryFn: async () => {
      const res = await client.get('/logs')
      return res.data
    }
  })
}

// Create new log
export function useAddLog() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (newLog) => {
      const res = await client.post('/logs', newLog)
      return res.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['logs'])
    }
  })
}