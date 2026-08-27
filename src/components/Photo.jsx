import { motion } from 'framer-motion'
export default function Photo({ src, alt, onClick, className = '' }) {
 return <motion.button className={`photo ${className}`} onClick={onClick} initial={{ opacity: 0, scale: .96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: .1 }} transition={{ duration: .65 }} aria-label={`View ${alt}`}><img src={src} alt={alt} loading="lazy" /></motion.button>
}
