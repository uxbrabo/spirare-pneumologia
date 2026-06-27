export interface InstagramPost {
  id: string
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
  media_url: string
  thumbnail_url?: string
  permalink: string
  caption?: string
  timestamp: string
}

export async function fetchInstagramPosts(token: string): Promise<InstagramPost[]> {
  if (!token) return []
  try {
    const fields = 'id,media_type,media_url,thumbnail_url,permalink,caption,timestamp'
    const url = `https://graph.instagram.com/me/media?fields=${fields}&limit=12&access_token=${token}`
    const res = await fetch(url)
    if (!res.ok) return []
    const data = await res.json() as { data?: InstagramPost[] }
    return data.data ?? []
  } catch {
    return []
  }
}
