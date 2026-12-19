/** Responsive image from /assets/img/<name>-sm|lg.webp. */
export default function Img({ name, alt, sizes = "100vw", w, h, eager = false, className }) {
  const base = `/assets/img/${name}`;
  return (
    <img
      className={className}
      src={`${base}-sm.webp`}
      srcSet={`${base}-sm.webp 900w, ${base}-lg.webp 1800w`}
      sizes={sizes}
      alt={alt}
      width={w}
      height={h}
      loading={eager ? "eager" : "lazy"}
      // React 18 passes this through only in lowercase
      fetchpriority={eager ? "high" : undefined}
    />
  );
}
