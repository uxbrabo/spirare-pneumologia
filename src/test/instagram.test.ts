import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fetchInstagramPosts } from '@/lib/instagram'

const mockFetch = vi.fn()
globalThis.fetch = mockFetch

describe('fetchInstagramPosts', () => {
  beforeEach(() => mockFetch.mockClear())

  it('returns empty array when no token', async () => {
    const result = await fetchInstagramPosts('')
    expect(result).toEqual([])
  })

  it('fetches and returns posts', async () => {
    const mockData = {
      data: [
        { id: '1', media_type: 'IMAGE', media_url: 'https://example.com/img.jpg', permalink: 'https://instagram.com/p/1', timestamp: '2026-01-01T00:00:00Z' },
      ],
    }
    mockFetch.mockResolvedValueOnce({ ok: true, json: async () => mockData })
    const result = await fetchInstagramPosts('TOKEN123')
    expect(result).toHaveLength(1)
    expect(result[0]).toHaveProperty('id', '1')
  })

  it('returns empty array on fetch error', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'))
    const result = await fetchInstagramPosts('TOKEN123')
    expect(result).toEqual([])
  })
})
