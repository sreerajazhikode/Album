import Photo from './Photo.jsx'
export default function MasonryGallery({ images, onImageClick, label = 'family celebration' }) {
 return <div className="masonry">{images.map((src, i) => <Photo key={`${src}-${i}`} src={src} alt={`${label} ${i + 1}`} onClick={() => onImageClick(src)} />)}</div>
}
