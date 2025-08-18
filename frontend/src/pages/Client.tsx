import { useEffect, useState } from 'react'
import { api, uploadFile } from '@/config'
import { GlassCard, SectionTitle, Button } from '@/components/Ui'

type FileRow = { id: number; original_name: string; stored_name: string; size_bytes: number; created_at: string; mime_type: string }

export default function Client() {
  const [me, setMe] = useState<any>(null)
  const [files, setFiles] = useState<FileRow[]>([])
  const [error, setError] = useState<string>('')

  const refresh = async () => {
    try {
      const user = await api('/auth/me.php')
      setMe(user)
      const list = await api<FileRow[]>('/uploads/list.php')
      setFiles(list)
    } catch (e: any) {
      setError('Please log in to access the client dashboard.')
    }
  }

  useEffect(() => { refresh() }, [])

  const onUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const form = new FormData()
    form.append('file', file)
    try {
      await uploadFile(form)
      await refresh()
    } catch (e: any) {
      setError(e.message)
    }
  }

  if (!me) {
    return (
      <GlassCard className="p-6">
        <div className="text-silver">{error || 'Loading...'}</div>
      </GlassCard>
    )
  }

  return (
    <div>
      <SectionTitle title="Client Dashboard" subtitle={`Welcome, ${me.name}`} />
      <div className="grid md:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <div className="font-semibold">Documents</div>
          <input type="file" className="mt-3" onChange={onUpload} />
          <div className="mt-4 space-y-2">
            {files.map((f) => (
              <div key={f.id} className="flex justify-between items-center">
                <div>
                  <div>{f.original_name}</div>
                  <div className="text-xs text-silver">{(f.size_bytes / 1024).toFixed(1)} KB</div>
                </div>
                <a className="btn-glass" href={`/api/uploads/download.php?id=${f.id}`}>Download</a>
              </div>
            ))}
          </div>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="font-semibold">Notifications & Messages</div>
          <div className="text-silver mt-2">Coming soon: internal messaging and notifications.</div>
        </GlassCard>
      </div>
    </div>
  )
}

