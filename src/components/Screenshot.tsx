type Picture = { light: string; dark: string; width: number; height: number };

type ScreenshotProps = Picture & {
  alt: string;
  /** Shown instead on a phone, where a picture of the whole window is too small to read. */
  phone?: Picture;
  /** Shows a whole window in a frame with round corners, which would cut through its square border. */
  framed?: boolean;
  /** Loads at once, for the one at the top of the page. */
  priority?: boolean;
};

// As wide as Mantine's `xs` breakpoint, which Hero.module.css switches at too.
const PHONE = "(max-width: 35.99em)";

/** Pushes the window's own border, 1px wide, out of the frame. */
const withoutBorder = { width: "calc(100% + 3px)", maxWidth: "none", margin: -1.5 };

/** A picture of the app in the visitor's own colour scheme; only the one shown is downloaded. */
export function Screenshot({
  light,
  dark,
  alt,
  width,
  height,
  phone,
  framed,
  priority,
}: ScreenshotProps) {
  return (
    <picture>
      {phone && (
        <>
          <source
            srcSet={phone.dark}
            media={`${PHONE} and (prefers-color-scheme: dark)`}
            width={phone.width}
            height={phone.height}
          />
          <source srcSet={phone.light} media={PHONE} width={phone.width} height={phone.height} />
        </>
      )}
      <source srcSet={dark} media="(prefers-color-scheme: dark)" />
      <img
        src={light}
        alt={alt}
        width={width}
        height={height}
        style={framed ? withoutBorder : undefined}
        loading={priority ? undefined : "lazy"}
        fetchPriority={priority ? "high" : undefined}
      />
    </picture>
  );
}
