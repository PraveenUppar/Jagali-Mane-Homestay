type Props = {
  /** File name in public/images, without the extension */
  name: string
  alt: string
  sizes?: string
  className?: string
  /** Load at once instead of on scroll */
  eager?: boolean
  /** Has a separate portrait version, `<name>-tall`, for phones */
  tall?: boolean
}

const set = (name: string) => `/images/${name}-900.webp 900w, /images/${name}.webp 1920w`

export default function Photo({ name, alt, sizes = '100vw', className, eager, tall }: Props) {
  return (
    <picture className="contents">
      {tall && <source media="(max-aspect-ratio: 4/5)" srcSet={set(`${name}-tall`)} sizes={sizes} />}
      <img src={`/images/${name}.webp`} srcSet={set(name)} sizes={sizes} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className={className} />
    </picture>
  )
}
