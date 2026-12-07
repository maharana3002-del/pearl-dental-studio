import { useState } from 'react'
// Looks for /public/images/<name>.jpg; shows a navy block if the photo is missing.
export default function Photo({ name, alt, className = '', priority = false }) {
  const [missing, setMissing] = useState(false)
  if (missing) return <div className={`photo-missing ${className}`} role="img" aria-label={alt} />
  return <img className={className} src={`/images/${name}.jpg`} alt={alt}
    loading={priority ? 'eager' : 'lazy'} decoding="async" onError={() => setMissing(true)} />
}
