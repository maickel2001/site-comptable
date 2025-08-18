import { motion } from 'framer-motion'
import React from 'react'

export function GlassCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={`glass glass-hover ${className}`}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  )
}

export function Button({ children, onClick, className = '', type = 'button' as 'button' | 'submit' | 'reset' }) {
  return (
    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type={type} onClick={onClick} className={`btn-glass ${className}`}>
      {children}
    </motion.button>
  )
}

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-8 text-center">
      <h2 className="text-3xl md:text-4xl font-semibold text-gradient">{title}</h2>
      {subtitle && <p className="text-silver mt-2">{subtitle}</p>}
    </div>
  )
}

