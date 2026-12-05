import { imageSources } from '../helpers'

export default function Picture({ src, alt, sizes = '(max-width: 700px) 100vw, 33vw', large = false, className, eager = false }) {
  const sources = imageSources(src)

  return (
    <img
      className={className}
      src={large && sources.large ? sources.large : sources.src}
      srcSet={sources.srcSet}
      sizes={sources.srcSet ? sizes : undefined}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={eager ? 'high' : undefined}
    />
  )
}
