import { useEffect, useState } from 'react'
import { api } from '@/config'
import { GlassCard, SectionTitle, Button } from '@/components/Ui'
import { Chart, ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js'

Chart.register(ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend)

type Stats = { users: number; clients: number; messages: number; files: number; blog_posts: number }

export default function Admin() {
  const [me, setMe] = useState<any>(null)
  const [stats, setStats] = useState<Stats | null>(null)
  const [error, setError] = useState<string>('')

  useEffect(() => {
    (async () => {
      try {
        const user = await api('/auth/me.php')
        setMe(user)
        const data = await api<Stats>('/admin/stats.php')
        setStats(data)
      } catch (e: any) {
        setError('Admin access required.')
      }
    })()
  }, [])

  if (!me) {
    return (
      <GlassCard className="p-6">
        <div className="text-silver">{error || 'Loading...'}</div>
      </GlassCard>
    )
  }

  return (
    <div>
      <SectionTitle title="Admin Panel" subtitle="Overview & Management" />
      <div className="grid md:grid-cols-3 gap-6">
        {stats && (
          <>
            <GlassCard className="p-6"><div className="text-silver">Users</div><div className="text-3xl">{stats.users}</div></GlassCard>
            <GlassCard className="p-6"><div className="text-silver">Clients</div><div className="text-3xl">{stats.clients}</div></GlassCard>
            <GlassCard className="p-6"><div className="text-silver">Blog Posts</div><div className="text-3xl">{stats.blog_posts}</div></GlassCard>
            <GlassCard className="p-6"><div className="text-silver">Messages</div><div className="text-3xl">{stats.messages}</div></GlassCard>
            <GlassCard className="p-6"><div className="text-silver">Files</div><div className="text-3xl">{stats.files}</div></GlassCard>
          </>
        )}
      </div>

      <div className="mt-10 grid md:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <div className="font-semibold">Services Manager</div>
          <div className="text-silver mt-2">Add/edit services (wire to upsert/delete APIs in real project work).</div>
          <Button className="mt-4">Add Service</Button>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="font-semibold">Blog CMS</div>
          <div className="text-silver mt-2">Create and edit posts.</div>
          <Button className="mt-4">New Post</Button>
        </GlassCard>
      </div>
    </div>
  )
}

