import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { GlassCard, Button, SectionTitle } from '@/components/Ui'
import { api } from '@/config'
import { useEffect, useState } from 'react'

type Testimonial = { id: number; author: string; role_title: string | null; content: string; rating: number }

export default function Home() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  useEffect(() => {
    api<Testimonial[]>('/testimonials/list.php').then(setTestimonials).catch(() => setTestimonials([]))
  }, [])

  return (
    <div>
      <section className="relative min-h-[70vh] flex items-center">
        <div className="grid md:grid-cols-2 gap-10 w-full items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
              Financial Clarity. <span className="text-gradient">Digital Precision.</span>
            </h1>
            <p className="text-silver mt-5 max-w-xl">
              Accountant & Developer delivering bookkeeping, tax, payroll, consulting, and automation.
            </p>
            <div className="mt-8 flex gap-4">
              <Link to="/contact"><Button>Get a Free Consultation</Button></Link>
              <Link to="/services"><Button className="border-accent text-accent">Explore Services</Button></Link>
            </div>
            <div className="mt-10 opacity-80 text-sm">ACCA • CPA • QuickBooks • Xero • Excel • Python</div>
          </div>
          <GlassCard className="p-8 min-h-[280px]">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
              <div className="text-lg">Your finance cockpit</div>
              <div className="mt-4 text-silver">Glass dashboard preview, glowing borders, subtle gradients.</div>
              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                {['Bookkeeping', 'Tax', 'Automation'].map((k) => (
                  <div key={k} className="glass p-4">
                    <div className="text-2xl">✨</div>
                    <div className="mt-2">{k}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </GlassCard>
        </div>
      </section>

      <section className="mt-20">
        <SectionTitle title="Services" subtitle="From fundamentals to future-ready tools" />
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { t: 'Bookkeeping', d: 'Monthly financials, reconciliation, and reporting.' },
            { t: 'Tax Declaration', d: 'Corporate and personal tax preparation and filing.' },
            { t: 'Payroll', d: 'Accurate payroll, filings, and compliance.' },
            { t: 'Consulting', d: 'Cash flow, budgeting, planning, and KPIs.' },
            { t: 'Digital Tools', d: 'Automation, dashboards, and integrations.' },
            { t: 'Audit', d: 'Readiness checklists and support.' },
          ].map((s) => (
            <GlassCard key={s.t} className="p-6">
              <div className="text-xl font-semibold">{s.t}</div>
              <div className="text-silver mt-2">{s.d}</div>
              <Link to="/services"><Button className="mt-4">Learn more</Button></Link>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <SectionTitle title="Testimonials" subtitle="What clients say" />
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <GlassCard key={t.id} className="p-6">
              <div className="text-silver">{t.content}</div>
              <div className="mt-3">— {t.author}{t.role_title ? `, ${t.role_title}` : ''}</div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="mt-20 text-center">
        <SectionTitle title="Ready to get started?" />
        <Link to="/contact"><Button>Book a Consultation</Button></Link>
      </section>
    </div>
  )
}

