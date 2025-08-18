import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function AuthModal({ open, onClose, onLogin, onRegister }: { open: boolean; onClose: () => void; onLogin: (e: string, p: string) => Promise<void>; onRegister: (n: string, e: string, p: string) => Promise<void> }) {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = async () => {
    setError('')
    try {
      if (mode === 'login') await onLogin(email, password)
      else await onRegister(name, email, password)
      onClose()
    } catch (e: any) {
      setError(e.message)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="glass p-6 w-full max-w-md" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }}>
            <div className="flex justify-between items-center">
              <div className="text-lg font-semibold">{mode === 'login' ? 'Login' : 'Register'}</div>
              <button onClick={onClose} className="text-silver">✕</button>
            </div>
            {mode === 'register' && <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="w-full glass px-4 py-2 mt-4" />}
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full glass px-4 py-2 mt-4" />
            <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" className="w-full glass px-4 py-2 mt-4" />
            {error && <div className="text-accent mt-3">{error}</div>}
            <div className="mt-5 flex gap-3">
              <button className="btn-glass" onClick={submit}>{mode === 'login' ? 'Login' : 'Create Account'}</button>
              <button className="glass px-4" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
                {mode === 'login' ? 'Need an account?' : 'Have an account?'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

