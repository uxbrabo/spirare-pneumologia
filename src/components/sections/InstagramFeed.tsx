import { motion } from 'framer-motion'
import { useInstagramFeed } from '@/hooks/useInstagramFeed'
import { SectionReveal, RevealItem } from '@/components/shared/SectionReveal'
import type { InstagramPost } from '@/lib/instagram'

const FALLBACK_POSTS: InstagramPost[] = Array.from({ length: 9 }, (_, i) => ({
  id: String(i),
  media_type: 'IMAGE' as const,
  media_url: '',
  permalink: 'https://www.instagram.com/spirarepneumologia/',
  timestamp: new Date().toISOString(),
}))

export function InstagramFeed() {
  const { data: posts, isLoading } = useInstagramFeed()
  const displayPosts = posts?.length ? posts.slice(0, 9) : FALLBACK_POSTS

  return (
    <section id="conteudo" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionReveal className="text-center mb-16">
          <RevealItem>
            <p className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest mb-4">
              @spirarepneumologia
            </p>
          </RevealItem>
          <RevealItem>
            <h2
              className="text-4xl md:text-5xl text-[#0D1F17]"
              
            >
              Conteúdo educativo
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="text-[#0D1F17]/60 text-lg mt-4">
              Informações sobre saúde respiratória para o seu dia a dia.
            </p>
          </RevealItem>
        </SectionReveal>

        <motion.div
          className="grid grid-cols-3 gap-3 md:gap-4"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {isLoading
            ? Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="aspect-square bg-gray-100 rounded-xl animate-pulse" />
              ))
            : displayPosts.map((post) => (
                <motion.a
                  key={post.id}
                  href={post.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aspect-square relative overflow-hidden rounded-xl bg-[#1B4332]/10 group"
                  variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } } }}
                  whileHover={{ scale: 1.02 }}
                >
                  {post.media_url ? (
                    <img
                      src={post.media_type === 'VIDEO' ? (post.thumbnail_url ?? post.media_url) : post.media_url}
                      alt={post.caption ?? 'Post Spirare'}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-[#1B4332]/30 text-4xl font-black">S</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-[#1B4332]/0 group-hover:bg-[#1B4332]/40 transition-colors flex items-center justify-center">
                    <svg className="text-white opacity-0 group-hover:opacity-100 transition-opacity" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </div>
                </motion.a>
              ))}
        </motion.div>

        <div className="text-center mt-10">
          <a
            href="https://www.instagram.com/spirarepneumologia/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#1B4332] font-semibold hover:underline"
          >
            Ver mais no Instagram
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
