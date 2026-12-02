import Image, { type ImageProps } from "next/image";

const assetBase = process.env.NEXT_PUBLIC_DAYOWRITES_ASSET_BASE?.replace(/\/$/, "");

export default function SiteImage({ src, alt, unoptimized, ...props }: ImageProps) {
  const remote = Boolean(assetBase && typeof src === "string" && src.startsWith("/assets/"));
  return (
    <Image
      {...props}
      alt={alt}
      src={remote ? `${assetBase}${src}` : src}
      unoptimized={remote || unoptimized}
    />
  );
}
