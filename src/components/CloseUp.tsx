import type { ComponentProps, CSSProperties } from "react";
import { Screenshot } from "./Screenshot";
import classes from "./CloseUp.module.css";

export type CloseUpProps = ComponentProps<typeof Screenshot> & {
  title: string;
  caption: string;
  /** In px, for a wide picture, which shrunk to a phone's width couldn't be read. */
  phoneHeight?: number;
};

/** A part of the app at about its real size, with what it's for below. */
export function CloseUp({ title, caption, phoneHeight, ...picture }: CloseUpProps) {
  return (
    // Shares its row's width by shape, so the pictures in it are equally high.
    <figure className={classes.closeUp} style={{ flexGrow: picture.width / picture.height }}>
      <div
        className={classes.frame}
        style={{ "--phone-height": phoneHeight && `${phoneHeight}px` } as CSSProperties}
      >
        <Screenshot {...picture} />
      </div>
      <figcaption className={classes.caption}>
        <strong>{title}</strong>
        {caption}
      </figcaption>
    </figure>
  );
}

/** Close-ups side by side, or below each other on a phone. */
export function CloseUpRow({ closeUps }: { closeUps: CloseUpProps[] }) {
  return (
    <div className={classes.row}>
      {closeUps.map((closeUp) => (
        <CloseUp key={closeUp.title} {...closeUp} />
      ))}
    </div>
  );
}
