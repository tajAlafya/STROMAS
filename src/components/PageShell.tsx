import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

function PageShell({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.main
      id="main-content"
      className="overflow-hidden"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {children}
    </motion.main>
  )
}

export default PageShell
