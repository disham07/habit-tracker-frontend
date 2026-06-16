import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import client from '../api/client'

// Get all habits
export function useHabits() {
  return useQuery({
    queryKey: ['habits'],
    queryFn: async () => {
      const res = await client.get('/habits')
      return res.data
    }
  })
}

// Create new habit
export function useAddHabit() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (newHabit) => {
      const res = await client.post('/habits', newHabit)
      return res.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['habits'])
    }
  })
}