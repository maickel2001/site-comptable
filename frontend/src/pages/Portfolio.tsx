import { useEffect, useState } from 'react'
import { api } from '@/config'
import { GlassCard, SectionTitle } from '@/components/Ui'

type Item = { id: number; slug: string; title: string; summary: string | null; details: string | null }

export default function Portfolio() {
  const [items, setItems] = useState<Item[]>([])
  useEffect(() => { api<Item[]>('/portfolio/list.php').then(setItems) }, [])

  return (
    <div>
      <SectionTitle title="Portfolio" subtitle="Dashboards & Automation" />
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((p) => (
          <GlassCard key={p.id} className="p-6">
            <div className="text-xl font-semibold">{p.title}</div>
            {p.summary && <div className="text-silver mt-2">{p.summary}</div>}
            {p.details && <div className="mt-3 text-sm opacity-80" dangerouslySetInnerHTML={{ __html: p.details }} />}
          </GlassCard>
        ))}
      </div>
    </div>
  )
}

