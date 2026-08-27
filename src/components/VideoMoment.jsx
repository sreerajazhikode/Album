import { motion } from 'framer-motion'
import { Play } from 'lucide-react'

export default function VideoMoment({ src, poster }) {
  return <motion.div className="video-moment" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .8 }}>
    <video src={src} poster={poster} autoPlay muted loop playsInline controls preload="metadata" aria-label="Engagement highlight video" />
    <span className="video-label"><Play fill="currentColor" /> A little film from our day</span>
  </motion.div>
}
