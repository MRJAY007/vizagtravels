// Finds a photo by name in src/assets/images (any of jpg, jpeg, png, webp, avif).
const files = import.meta.glob('../assets/images/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' })
const byName = {}
for (const [path, url] of Object.entries(files)) byName[path.split('/').pop().replace(/\.[^.]+$/, '')] = url

export default function Photo({ name, alt = '', eager = false, className = '' }) {
  const src = byName[name]
  if (!src) {
    return (
      <div className={`ph ${className}`} role="img" aria-label={alt || name}>
        <span>Add photo: {name}.jpg</span>
      </div>
    )
  }
  return <img className={className} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
}
