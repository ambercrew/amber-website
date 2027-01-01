import { Fragment, useState } from "react";
import classes from "./TryCloze.module.css";

const sentence = [
  { text: "Reviews " },
  { text: "spread over days", hidden: true },
  { text: " are worth far more than the same number of reviews " },
  { text: "crammed", hidden: true },
  { text: " into one sitting." },
];

/** A cloze card to try: each gap shows its words when clicked. */
export function TryCloze() {
  const [shown, setShown] = useState<string[]>([]);

  const toggle = (text: string) =>
    setShown((texts) =>
      texts.includes(text) ? texts.filter((other) => other !== text) : [...texts, text],
    );

  return (
    <p className={classes.sentence}>
      {sentence.map(({ text, hidden }) =>
        hidden ? (
          <button
            key={text}
            type="button"
            aria-label={shown.includes(text) ? `${text}, hide` : "Show the hidden words"}
            onClick={() => toggle(text)}
          >
            {shown.includes(text) ? text : "[...]"}
          </button>
        ) : (
          <Fragment key={text}>{text}</Fragment>
        ),
      )}
    </p>
  );
}
