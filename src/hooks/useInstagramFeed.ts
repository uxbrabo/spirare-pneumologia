import { useQuery } from '@tanstack/react-query'
import { fetchInstagramPosts, type InstagramPost } from '@/lib/instagram'

export function useInstagramFeed() {
  const token = import.meta.env.VITE_INSTAGRAM_TOKEN as string | undefined
  return useQuery<InstagramPost[]>({
    queryKey: ['instagram-feed'],
    queryFn: () => fetchInstagramPosts(token ?? ''),
    staleTime: 30 * 60 * 1000,
    enabled: Boolean(token),
  })
}
