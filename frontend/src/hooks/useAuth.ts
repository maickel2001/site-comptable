import { useEffect, useState } from 'react'
import { api } from '@/config'

export function useAuth() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const refresh = async () => {
    try {
      const me = await api('/auth/me.php')
      setUser(me)
    } catch (e) {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { refresh() }, [])

  const login = async (email: string, password: string) => {
    await api('/auth/login.php', { method: 'POST', body: JSON.stringify({ email, password }) })
    await refresh()
  }

  const register = async (name: string, email: string, password: string) => {
    await api('/auth/register.php', { method: 'POST', body: JSON.stringify({ name, email, password }) })
    await refresh()
  }

  const logout = async () => {
    await api('/auth/logout.php', { method: 'POST' })
    setUser(null)
  }

  return { user, loading, login, register, logout }
}

