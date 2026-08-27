import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
export default function Lightbox({ images, active, close, setActive }) {
 useEffect(() => { const k = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') setActive((active - 1 + images.length) % images.length); if (e.key === 'ArrowRight') setActive((active + 1) % images.length) }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [active, images.length, close, setActive])
 return <AnimatePresence>{active >= 0 && <motion.div className="lightbox" onClick={close} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><button className="lightbox-close" onClick={close}><X /></button><button className="lightbox-arrow left" onClick={e => { e.stopPropagation(); setActive((active - 1 + images.length) % images.length) }}><ChevronLeft /></button><motion.img key={images[active]} src={images[active]} initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} onClick={e => e.stopPropagation()} /><button className="lightbox-arrow right" onClick={e => { e.stopPropagation(); setActive((active + 1) % images.length) }}><ChevronRight /></button></motion.div>}</AnimatePresence>
}
