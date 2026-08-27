import { motion } from 'framer-motion'

export default function AlbumSection({ number, title, subtitle, quote, children, id, tone = '' }) {
  return <section id={id} className={`album-section ${tone}`}>
    <motion.div className="section-intro" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .8 }}>
      <span className="eyebrow">{String(number).padStart(2, '0')} · OUR STORY</span>
      <h2>{title}</h2><div className="gold-divider"><i />✦<i /></div><p>{subtitle}</p>
      {quote && <blockquote>“{quote}”</blockquote>}
    </motion.div>{children}
  </section>
}
