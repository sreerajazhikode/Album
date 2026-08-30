import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUp, Menu, X } from 'lucide-react'
import { albumImages, couplePortraits, familyAlbumImages, engagementHighlightVideo, photos, familyImages } from './assets/albumData.js'
import AlbumSection from './components/AlbumSection.jsx'
import Photo from './components/Photo.jsx'
import CoupleGallery from './components/CoupleGallery.jsx'
import FamilyGallery from './components/FamilyGallery.jsx'
import VideoMoment from './components/VideoMoment.jsx'
import Lightbox from './components/Lightbox.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import Footer from './components/Footer.jsx'

const nav = [['entry','Entry'], ['promise','The Promise'], ['portraits','Portraits'], ['family','Families']]
export default function App() {
 const [open, setOpen] = useState(false), [lightbox, setLightbox] = useState(-1), [menu, setMenu] = useState(false); const { scrollYProgress, scrollY } = useScroll(); const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 20 }); const all = [...photos, ...couplePortraits.slice(3), ...familyImages];
 useEffect(() => { const f = () => setOpen(scrollY.get() > 500); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f) }, [scrollY]); const show = src => setLightbox(all.indexOf(src));
 return <><motion.div className="progress" style={{ scaleX }} /><header><a href="#home" className="monogram">S <span>♥</span> A</a><nav>{nav.map(([id,label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav><button className="menu" onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>{menu && <div className="mobile-nav">{nav.map(([id,label]) => <a onClick={() => setMenu(false)} key={id} href={`#${id}`}>{label}</a>)}</div>}</header>
 <main><section id="home" className="hero"><img src={photos[0]} alt="Engagement couple" /><div className="hero-overlay" /><div className="hero-content"><p className="eyebrow">THE ENGAGEMENT OF</p><h1>Sreeraj <em>♥</em> <br />Anusree</h1><div className="hero-line" /><p className="event">Engagement Ceremony · 23 August 2026</p><p className="hero-quote">Every love story is beautiful, but ours is my favorite.</p><a href="#entry" className="scroll-cue">Scroll to begin <b>↓</b></a></div><span className="petal p1">✦</span><span className="petal p2">♥</span></section>
 <AlbumSection id="entry" number={1} title="The beginning of forever" subtitle="A morning held gently in golden light." quote="And suddenly, all the love songs were about you."><div className="feature-frame"><Photo src={photos[1]} alt="Bride and groom arrival" onClick={() => show(photos[1])} /></div></AlbumSection>
 <AlbumSection number={2} title="A moment filled with smiles" subtitle="The bouquet, passed with a little bit of magic."><div className="two-up"><Photo src={photos[2]} alt="Bouquet moment" onClick={() => show(photos[2])}/><Photo src={photos[4]} alt="Sharing smiles" onClick={() => show(photos[4])}/></div></AlbumSection>
 <AlbumSection id="promise" number={3} title="Two hearts, one promise" subtitle="A quiet yes, a promise made to last a lifetime." tone="rose"><div className="ring-frame"><span className="ring-glow"/><Photo src={photos[3]} alt="Ring exchange" onClick={() => show(photos[3])}/></div></AlbumSection>
 <AlbumSection number={4} title="Sweet moments together" subtitle="A little sweetness for the very best beginning."><div className="portrait-center"><Photo src={photos[5]} alt="Cake cutting" onClick={() => show(photos[5])}/></div></AlbumSection>
 <AlbumSection number={5} title="With love, always" subtitle="Thoughtful gestures, beautifully remembered."><div className="magazine"><Photo src={photos[6]} alt="Gift giving" onClick={() => show(photos[6])}/><div className="mag-copy"><span>CHERISHED</span><p>Every blessing, every embrace, every thoughtful gift became part of our story.</p></div><Photo src={photos[7]} alt="Gift celebration" onClick={() => show(photos[7])}/></div></AlbumSection>
 <AlbumSection id="portraits" number={6} title="Just the two of us" subtitle="Our favorite place has always been right beside each other." tone="dark"><CoupleGallery images={couplePortraits} onImageClick={show}/></AlbumSection>
 <AlbumSection number={7} title="A little film of us" subtitle="A few moving moments, saved for always." tone="rose"><VideoMoment src={engagementHighlightVideo} poster={albumImages.couplePortraitHero} /></AlbumSection>
 <AlbumSection number={8} title="The people who raised us" subtitle="A love story is never written by just two people."><div className="family-pairs"><Photo src={photos[1]} alt="Bride parents" onClick={() => show(photos[1])}/><Photo src={photos[6]} alt="Groom parents" onClick={() => show(photos[6])}/><Photo src={photos[4]} alt="Bride family" onClick={() => show(photos[4])}/></div></AlbumSection>
 <AlbumSection id="family" number={9} title="Our forever family" subtitle="The laughter, the love, the beautiful people behind every moment." quote="Family is where life begins and love never ends."><FamilyGallery images={familyImages} onImageClick={show} /></AlbumSection>
 <section className="ending"><img src={photos[11]} alt="Couple together"/><div><span>WITH ALL OUR LOVE</span><h2>Thank You</h2><p>Thank you for being a part of our special day.</p><i>♥</i><i>♥</i><i>♥</i></div></section></main><Footer/><MusicPlayer/>{open && <button className="top" onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}><ArrowUp/></button>}<Lightbox images={all} active={lightbox} close={() => setLightbox(-1)} setActive={setLightbox}/></>
}
