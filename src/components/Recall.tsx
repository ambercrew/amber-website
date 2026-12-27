import recall from "../assets/screenshots/close-recall.webp";
import recallDark from "../assets/screenshots/close-recall-dark.webp";
import writing from "../assets/screenshots/close-writing.webp";
import writingDark from "../assets/screenshots/close-writing-dark.webp";
import { CloseUpRow } from "./CloseUp";
import type { CloseUpProps } from "./CloseUp";
import { Section } from "./Section";
import classes from "./Recall.module.css";

const recalling: CloseUpProps[] = [
  {
    title: "Write it from memory",
    caption: "While you write, the text is blurred, so you can't peek.",
    light: writing,
    dark: writingDark,
    alt: "A box asking what you remember from what you just read, half filled in, with the article around it blurred",
    width: 1472,
    height: 1184,
  },
  {
    title: "See what slipped",
    caption: "Compare with the text yourself, or let the AI tutor point to the passages.",
    light: recall,
    dark: recallDark,
    alt: "AI feedback on a recall: one point covered and one not quite right, each with a quote from the text",
    width: 664,
    height: 852,
  },
];

export function Recall() {
  return (
    <Section
      id="recall"
      title="Find out what stuck, while you read"
      lead="After a section, Amber can ask what you remember. Trying to recall it helps you keep it more than reading it again, and shows what to go back to. You can skip it, or turn it off."
    >
      <div className={classes.pictures}>
        <CloseUpRow closeUps={recalling} />
      </div>
    </Section>
  );
}
