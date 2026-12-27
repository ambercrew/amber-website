import { Title } from "@mantine/core";
import {
  ArrowCounterClockwise,
  ArrowsLeftRight,
  CalendarDots,
  ChartBar,
  Command,
  FileArrowDown,
  HardDrives,
  SlidersHorizontal,
} from "@phosphor-icons/react";
import ask from "../assets/screenshots/close-ask.webp";
import askDark from "../assets/screenshots/close-ask-dark.webp";
import browser from "../assets/screenshots/close-browser.webp";
import browserDark from "../assets/screenshots/close-browser-dark.webp";
import draft from "../assets/screenshots/close-draft.webp";
import draftDark from "../assets/screenshots/close-draft-dark.webp";
import image from "../assets/screenshots/close-image.webp";
import imageDark from "../assets/screenshots/close-image-dark.webp";
import math from "../assets/screenshots/close-math.webp";
import mathDark from "../assets/screenshots/close-math-dark.webp";
import { CloseUp, CloseUpRow } from "./CloseUp";
import type { CloseUpProps } from "./CloseUp";
import { Section } from "./Section";
import classes from "./Features.module.css";

const browsing: CloseUpProps = {
  title: "Keep a big library in order",
  caption:
    "Find things by tag, due date, priority or a phrase in the text. Then study just those, or change them all at once.",
  light: browser,
  dark: browserDark,
  alt: "Extracts and cards tagged memory listed by priority, with three selected and a menu of what to do with them",
  width: 2328,
  height: 764,
  phoneHeight: 300,
};

const assisting: CloseUpProps[] = [
  {
    title: "Draft a card",
    caption: "You see it before it's saved. Approve it, edit it, or say what to change.",
    light: draft,
    dark: draftDark,
    alt: "The AI asks to create a card, with buttons to reject or approve it",
    width: 624,
    height: 800,
  },
  {
    title: "Ask your library",
    caption: "It searches the texts and cards you've saved, and links to the passages it finds.",
    light: ask,
    dark: askDark,
    alt: "The AI answers a question with links to three saved extracts",
    width: 624,
    height: 800,
  },
];

const cardTypes: CloseUpProps[] = [
  {
    title: "Cards from pictures",
    caption: "Cover the labels on a diagram or map, and each one becomes a card.",
    light: image,
    dark: imageDark,
    alt: "A diagram of the Earth's layers with its labels covered, except the one just answered",
    width: 1224,
    height: 864,
  },
  {
    title: "Cards with math and code",
    caption: "Equations, highlighted code and tables work on your cards and in your texts.",
    light: math,
    dark: mathDark,
    alt: "A card about Bayes' theorem with an equation and two lines of Python",
    width: 1144,
    height: 808,
  },
];

const more = [
  {
    icon: ArrowsLeftRight,
    title: "Syncs with Anki",
    body: "Cards and reviews go both ways, on your computer.",
  },
  {
    icon: FileArrowDown,
    title: "Opens your files",
    body: "PDF, EPUB, Word, Markdown, HTML and text, and Anki decks.",
  },
  {
    icon: SlidersHorizontal,
    title: "A plan for each subject",
    body: "Set how well you want to remember it, and how many new cards a day.",
  },
  {
    icon: CalendarDots,
    title: "Catch up after a break",
    body: "Spread what's due over the coming days, most important first.",
  },
  {
    icon: ChartBar,
    title: "See your progress",
    body: "Today's study time, a year of activity and what's coming due.",
  },
  {
    icon: Command,
    title: "Works from the keyboard",
    body: "Shortcuts for reading, extracting and reviewing, and a command palette.",
  },
  {
    icon: ArrowCounterClockwise,
    title: "Hard to lose anything",
    body: "Undo an extract, restore from the trash, and get automatic backups.",
  },
  {
    icon: HardDrives,
    title: "Works offline",
    body: "Your library is one database on your own device.",
  },
];

export function Features() {
  return (
    <Section id="features" title="A closer look">
      <div className={classes.rows}>
        <CloseUpRow closeUps={cardTypes} />
        <div className={classes.ai}>
          <div className={classes.intro}>
            <Title order={3} className={classes.title}>
              An AI tutor that knows your material
            </Title>
            <p>
              Stuck on a paragraph? Ask it to explain. It reads the text you have open, searches what
              you've saved, and changes nothing without asking. Run it on your own computer with
              Ollama, or use your key for OpenAI, Gemini or OpenRouter.
            </p>
          </div>
          <CloseUpRow closeUps={assisting} />
        </div>
        <CloseUp {...browsing} />
      </div>
      <ul className={classes.more}>
        {more.map(({ icon: Icon, title, body }) => (
          <li key={title}>
            <Icon size={26} weight="duotone" className={classes.icon} />
            <div>
              <strong>{title}</strong>
              {body}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
