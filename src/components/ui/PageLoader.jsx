import { motion } from 'framer-motion'
import brandLogo from '../../assets/images/form-and-force-logo.svg'

const EASE = [0.16, 1, 0.3, 1]

export default function PageLoader() {
  return (
    <motion.div
      className="page-loader"
      role="status"
      aria-label="Loading Form and Force"
      initial={{ clipPath: 'inset(0 0 0 0)' }}
      exit={{
        clipPath: 'inset(0 0 100% 0)',
        transition: { duration: 0.82, ease: EASE, delay: 0.08 },
      }}
    >
      <div className="page-loader__content">
        <motion.div
          className="page-loader__mark mx-auto"
          initial={{ opacity: 0, scale: 0.7, rotate: -18 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <motion.div
            animate={{ rotate: [0, 180, 360], scale: [1, 1.08, 1] }}
            transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity }}
          >
            <img src={brandLogo} alt="" className="h-11 w-11" />
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12, letterSpacing: '0.35em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.18em' }}
          transition={{ duration: 0.65, delay: 0.18, ease: EASE }}
          className="mt-7 text-center font-body text-[10px] uppercase text-ash/75"
        >
          Form &amp; Force
        </motion.p>

        <div className="page-loader__track mt-6" aria-hidden="true">
          <motion.span
            className="page-loader__progress"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.45, delay: 0.12, ease: EASE }}
          />
        </div>
      </div>
      <motion.span
        aria-hidden="true"
        className="page-loader__curtain-line"
        initial={{ scaleX: 0, transformOrigin: 'left' }}
        animate={{ scaleX: 1 }}
        exit={{ x: '100%', transition: { duration: 0.45, ease: EASE } }}
        transition={{ duration: 0.5, delay: 1.1, ease: EASE }}
      />
    </motion.div>
  )
}
