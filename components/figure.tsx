import Image from "next/image";

/**
 * Photo with an optional caption. Sizes are required because static export
 * cannot measure images at request time.
 */
export default function Figure({
  src,
  alt,
  caption,
  width = 1600,
  height = 1067,
  priority = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  return (
    <figure className="my-8">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="rounded-lg border border-border"
      />
      {caption && (
        <figcaption className="mt-2 text-center text-sm text-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
