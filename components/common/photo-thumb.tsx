import Image from "next/image";
import { picsumUrl } from "@/lib/mock/images";
import { cn } from "@/lib/utils";

interface PhotoThumbProps {
  seed: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export function PhotoThumb({
  seed,
  alt,
  width = 480,
  height = 360,
  className,
  sizes = "(max-width: 768px) 45vw, 240px",
  priority,
}: PhotoThumbProps) {
  return (
    <Image
      src={picsumUrl(seed, width, height)}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
