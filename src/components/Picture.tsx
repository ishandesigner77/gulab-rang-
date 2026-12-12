import type { ImgHTMLAttributes } from "react";
import { img, toneFor } from "../lib/assets";

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> {
  /** File name in public/images, without extension. */
  name: string;
}

/** An image from public/images. Cut-out plants get a soft colour tone behind them. */
export function Picture({ name, className, style, alt = "", ...rest }: Props) {
  const tone = toneFor(name);
  return (
    <img
      src={img(name)}
      alt={alt}
      className={[className, tone ? "cut" : ""].filter(Boolean).join(" ") || undefined}
      style={tone ? ({ "--tone": tone, ...style } as React.CSSProperties) : style}
      {...rest}
    />
  );
}
