import React from 'react'
import { motion } from 'framer-motion'

export default function ActionButton({
  label,
  icon: Icon,
  variant = 'outline',
  fullWidth = false,
  onClick,
  disabled = false,
}) {
  const styles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    flex: fullWidth ? 1 : 'auto',
    width: fullWidth ? '100%' : 'auto',
    background: variant === 'primary'
      ? 'linear-gradient(90deg, #06b6d4, #0891b2)'
      : 'rgba(255,255,255,0.05)',
    color: disabled ? '#6b7280' : variant === 'primary' ? '#fff' : '#0ea5e9',
    padding: '6px 12px',
    borderRadius: 8,
    fontSize: 12,
    lineHeight: 1,
    minHeight: 30,
    border: variant === 'primary' ? 'none' : '1px solid rgba(0,255,255,0.1)',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    boxShadow: variant === 'primary' ? '0 0 12px rgba(6,182,212,0.18)' : 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.55 : 1,
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="btn"
      whileHover={disabled ? undefined : { scale: 1.08 }}
      style={styles}
      disabled={disabled}
    >
      {Icon && <Icon size={14} />} {label}
    </motion.button>
  )
}
