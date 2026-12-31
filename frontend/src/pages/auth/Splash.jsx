import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { motion } from 'motion/react'

export default function Splash() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => navigate('/login', { replace: true }), 2400)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <main className="auth-bg flex items-center justify-center px-4">
      <motion.img
        src="/taskade-logo.svg"
        alt="Taskade"
        className="w-[466px] max-w-full"
        initial={{ scaleX: 0.8, scaleY: 0.3 }}
        animate={{ scaleX: 1, scaleY: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
      />
    </main>
  )
}