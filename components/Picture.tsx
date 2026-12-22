import pictures from "@/data/pictures.json";

interface Props extends Omit<React.ComponentProps<"img">, "src" | "srcSet" | "width" | "height"> {
  /** A picture of public/devices or public/wall. */
  src: string;
  alt: string;
  sizes: string;
  /** For what is on screen at first: not lazy, and ahead of the rest. */
  priority?: boolean;
}

/** An image whose sizes were all prepared by `npm run images`, never resized on demand. */
export function Picture({ src, alt, sizes, priority, ...rest }: Props) {
  const { width, height, widths } = pictures[src as keyof typeof pictures];
  const srcSet = [...widths.map((w) => `/sized${src.replace(".webp", `-${w}.webp`)} ${w}w`), `${src} ${width}w`].join(", ");
  return (
    // eslint-disable-next-line @next/next/no-img-element -- next/image resizes on the first visit, which is slow
    <img
      sizes={sizes}
      srcSet={srcSet}
      src={src}
      alt={alt}
      width={width}
      height={height}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      {...rest}
    />
  );
}
