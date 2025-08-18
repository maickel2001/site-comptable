import { useEffect, useState } from 'react'
import { api } from '@/config'
import { GlassCard, SectionTitle, Button } from '@/components/Ui'

type Service = { id: number; slug: string; title: string; description: string; price_min: number | null; price_max: number | null }

export default function Services() {
  const [services, setServices] = useState<Service[]>([])
  useEffect(() => {
    api<Service[]>('/services/list.php').then(setServices)
  }, [])

  return (
    <div>
      <SectionTitle title="Services" subtitle="Glassmorphism grid with pricing" />
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s) => (
          <GlassCard key={s.id} className="p-6">
            <div className="text-xl font-semibold">{s.title}</div>
            <div className="text-silver mt-2">{s.description}</div>
            <div className="mt-4 text-accent">
              {s.price_min !== null ? `$${s.price_min.toFixed(2)}` : 'Custom'}
              {s.price_max !== null ? ` – $${s.price_max.toFixed(2)}` : ''}
            </div>
            <Button className="mt-4">Request Quote</Button>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}

