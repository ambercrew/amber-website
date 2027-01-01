import { useState } from "react";
import image from "../assets/screenshots/close-image.webp";
import imageDark from "../assets/screenshots/close-image-dark.webp";
import { Screenshot } from "./Screenshot";
import classes from "./TryCard.module.css";

/** `top` in % of the picture, where the label is in it. */
const labels = [
  { name: "Crust", top: 18.8 },
  { name: "Mantle", top: 31.2 },
  { name: "Outer core", top: 43.5 },
  { name: "Inner core", top: 55.8 },
];

/** A picture card to try: each label is covered until it's clicked. */
export function TryCard() {
  const [shown, setShown] = useState<string[]>([]);

  const toggle = (name: string) =>
    setShown((names) =>
      names.includes(name) ? names.filter((other) => other !== name) : [...names, name],
    );

  return (
    <div className={classes.card}>
      <Screenshot
        light={image}
        dark={imageDark}
        alt="A diagram of the Earth's four layers, with their labels covered"
        width={1224}
        height={864}
      />
      {labels.map(({ name, top }, index) => {
        const isShown = shown.includes(name);
        return (
          <button
            key={name}
            type="button"
            className={classes.label}
            style={{ top: `${top}%` }}
            data-shown={isShown || undefined}
            aria-label={isShown ? `${name}, hide` : `Show label ${index + 1}, from the outside in`}
            onClick={() => toggle(name)}
          />
        );
      })}
    </div>
  );
}
