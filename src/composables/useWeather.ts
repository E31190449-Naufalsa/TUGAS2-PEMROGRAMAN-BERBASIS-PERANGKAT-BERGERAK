import { useQuery } from '@tanstack/vue-query'
import { getWeather } from '../services/weather.service'

export const useWeather = () => {
  return useQuery({
    queryKey: ['weather'],
    queryFn: getWeather,

    refetchInterval: 10000,
    refetchOnWindowFocus: true,
  })
}