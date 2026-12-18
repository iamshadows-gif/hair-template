import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { cn } from "../../utils/cn";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Extra classes applied only to the fallback block */
  fallbackClassName?: string;
  /** Hide the placeholder icon (e.g. for dark hero backgrounds) */
  hideIcon?: boolean;
  loading?: "lazy" | "eager";
}

/**
 * Renders an image from the config. If the file is missing (before the client's
 * photos are added) a neutral, on-brand placeholder block is shown instead.
 */
export function SmartImage({
  src,
  alt,
  className,
  fallbackClassName,
  hideIcon,
  loading = "lazy",
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex items-center justify-center bg-beige text-gold-deep/50",
          className,
          fallbackClassName
        )}
      >
        {!hideIcon && <ImageIcon strokeWidth={1} className="h-10 w-10" aria-hidden="true" />}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
