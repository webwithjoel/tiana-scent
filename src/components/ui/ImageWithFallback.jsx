export default function ImageWithFallback({ src, alt, ...props }) {
  return <img src={src} alt={alt} onError={(event) => {
    event.currentTarget.src = '/images/brand-bag.jpg'
  }} {...props} />
}
