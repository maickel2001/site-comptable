import { useEffect, useState } from 'react'
import { api } from '@/config'
import { GlassCard, SectionTitle } from '@/components/Ui'

type Post = { id: number; slug: string; title: string; excerpt: string | null; created_at: string }

export default function Blog() {
  const [posts, setPosts] = useState<Post[]>([])
  useEffect(() => { api<Post[]>('/blog/list.php').then(setPosts) }, [])

  return (
    <div>
      <SectionTitle title="Blog" subtitle="Insights & Best Practices" />
      <div className="grid md:grid-cols-2 gap-6">
        {posts.map((p) => (
          <GlassCard key={p.id} className="p-6">
            <div className="text-xl font-semibold">{p.title}</div>
            {p.excerpt && <div className="text-silver mt-2">{p.excerpt}</div>}
            <div className="text-xs opacity-60 mt-3">{new Date(p.created_at).toLocaleDateString()}</div>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}

