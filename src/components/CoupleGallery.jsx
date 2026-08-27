import Photo from './Photo.jsx'

export default function CoupleGallery({ images, onImageClick }) {
  return <div className="cinema"><Photo src={images[0]} alt="Couple portrait" onClick={() => onImageClick(images[0])} /><div className="cinema-strip">{images.slice(1).map((src, index) => <Photo key={src} src={src} alt={`Couple portrait ${index + 2}`} onClick={() => onImageClick(src)} />)}</div></div>
}
