import { FormEvent, useState } from 'react'
import { api } from '@/config'
import { GlassCard, SectionTitle, Button } from '@/components/Ui'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', body: '' })
  const [status, setStatus] = useState<string>('')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('')
    try {
      await api('/messages/send.php', { method: 'POST', body: JSON.stringify(form) })
      setStatus('Message sent!')
      setForm({ name: '', email: '', subject: '', body: '' })
    } catch (e: any) {
      setStatus(e.message)
    }
  }

  return (
    <div>
      <SectionTitle title="Contact" subtitle="Let’s work together" />
      <div className="grid md:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <form onSubmit={submit} className="space-y-4">
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" className="w-full glass px-4 py-2" />
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="w-full glass px-4 py-2" />
            <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Subject" className="w-full glass px-4 py-2" />
            <textarea value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} placeholder="Message" className="w-full glass px-4 py-2 h-32" />
            <Button type="submit">Send</Button>
            {status && <div className="text-accent">{status}</div>}
          </form>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="text-lg font-semibold">Office & Map</div>
          <div className="text-silver mt-2">123 Finance Ave • Paris / Remote</div>
          <div className="mt-6 h-64 glass"></div>
        </GlassCard>
      </div>
    </div>
  )
}

