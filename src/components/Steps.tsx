import type { ComponentProps, ReactNode } from "react";
import { Text, Title } from "@mantine/core";
import extract from "../assets/screenshots/close-extract.webp";
import extractDark from "../assets/screenshots/close-extract-dark.webp";
import math from "../assets/screenshots/close-math.webp";
import mathDark from "../assets/screenshots/close-math-dark.webp";
import read from "../assets/screenshots/close-read.webp";
import readDark from "../assets/screenshots/close-read-dark.webp";
import recall from "../assets/screenshots/close-recall.webp";
import recallDark from "../assets/screenshots/close-recall-dark.webp";
import review from "../assets/screenshots/close-review.webp";
import reviewDark from "../assets/screenshots/close-review-dark.webp";
import writing from "../assets/screenshots/close-writing.webp";
import writingDark from "../assets/screenshots/close-writing-dark.webp";
import phoneExtract from "../assets/screenshots/phone-extract.webp";
import phoneExtractDark from "../assets/screenshots/phone-extract-dark.webp";
import phoneReview from "../assets/screenshots/phone-review.webp";
import phoneReviewDark from "../assets/screenshots/phone-review-dark.webp";
import phoneStop from "../assets/screenshots/phone-stop.webp";
import phoneStopDark from "../assets/screenshots/phone-stop-dark.webp";
import phoneWriting from "../assets/screenshots/phone-writing.webp";
import phoneWritingDark from "../assets/screenshots/phone-writing-dark.webp";
import { Screenshot } from "./Screenshot";
import { Sources } from "./Sources";
import { Tile } from "./Tile";
import { TryCard } from "./TryCard";
import { TryCloze } from "./TryCloze";
import section from "./Section.module.css";
import classes from "./Steps.module.css";

/** The five steps in the order a reader does them. The sentence saved in the third is the card in the last two. */
export function Steps() {
  return (
    <div id="how">
      <div className={classes.intro}>
        <Title order={2} className={section.heading}>
          A month after you read something, most of it is gone
        </Title>
        <Text c="dimmed" className={section.lead}>
          Amber brings back the parts worth keeping, in five steps.
        </Text>
      </div>

      <Step
        number={1}
        name="Import"
        title="Everything you read, on one quiet page"
        lead={
          <>
            Paste a link, or drop an <span className={classes.nowrap}>e-book,</span> Word file or
            PDF. Each opens as the same clean page, in your font and line width. A PDF can also keep
            its own layout. Markdown files and Anki decks work too.
          </>
        }
      >
        <p className={classes.more}>
          Give each text a priority, and the ones you care about most come up first.
        </p>
        <Sources />
      </Step>

      <Step
        number={2}
        name="Read"
        title="Read a little, and stop anywhere"
        lead="Amber keeps your place and brings the text back another day, so you can have ten on the go."
        picture={{
          light: read,
          dark: readDark,
          alt: "An article open partway, with a bookmark where the reader stopped and two highlighted extracts",
          width: 1400,
          height: 1080,
          phone: { light: phoneStop, dark: phoneStopDark, width: 786, height: 1040 },
        }}
      >
        <Tile
          title="Check yourself as you go"
          body="After a section, Amber asks what you remember and blurs the text while you write. The AI tutor can then check your answer."
          className={classes.recall}
        >
          <div className={classes.recallPictures}>
            <Screenshot
              light={writing}
              dark={writingDark}
              alt="A box asking what you remember from what you just read, half filled in, with the article around it blurred"
              width={1472}
              height={1184}
              phone={{ light: phoneWriting, dark: phoneWritingDark, width: 792, height: 1050 }}
            />
            <Screenshot
              light={recall}
              dark={recallDark}
              alt="AI feedback on a recall: one point covered and one not quite right, each with a quote from the text"
              width={640}
              height={830}
            />
          </div>
        </Tile>
      </Step>

      <Step
        number={3}
        name="Extract"
        title="Pull out what's worth keeping"
        lead="Select a passage and press Extract, or capture a figure from a PDF. Each comes back another day, linked to where you found it."
        picture={{
          light: extract,
          dark: extractDark,
          alt: "A selected sentence with Amber's menu above it: Extract, Collect, Cloze, AI context and AI cards",
          width: 1360,
          height: 1040,
          phone: { light: phoneExtract, dark: phoneExtractDark, width: 786, height: 770 },
        }}
      />

      <Step
        number={4}
        name="Make cards"
        title="Turn it into a card, for any subject"
        lead="Hide some words, write a question or cover part of a picture. Try the first two."
      >
        <div className={classes.cards}>
          <Tile title="Cover part of a picture" body="Name a layer, then click its label to check.">
            <TryCard />
          </Tile>
          <Tile title="Hide the words to remember" body="Click a gap to check.">
            <TryCloze />
          </Tile>
          <Tile title="Ask with equations and code">
            <div className={classes.frame}>
              <Screenshot
                light={math}
                dark={mathDark}
                alt="A card with Bayes' theorem and a Python function on its back"
                width={912}
                height={808}
              />
            </div>
          </Tile>
        </div>
      </Step>

      <Step
        number={5}
        name="Review"
        title="Review it just before you forget"
        lead="Texts, extracts and cards come up in one queue, most important first. The better you know a card, the longer Amber waits to show it again, using FSRS."
        picture={{
          light: review,
          dark: reviewDark,
          alt: "Amber's study queue with nine items due, beside a card with its answer shown and the Again, Hard, Good and Easy buttons",
          width: 1600,
          height: 1160,
          phone: { light: phoneReview, dark: phoneReviewDark, width: 786, height: 1040 },
        }}
      />
    </div>
  );
}

type StepProps = {
  number: number;
  name: string;
  title: string;
  lead: ReactNode;
  /** Beside the text; without one, the text has the whole width. */
  picture?: ComponentProps<typeof Screenshot>;
  children?: ReactNode;
};

function Step({ number, name, title, lead, picture, children }: StepProps) {
  return (
    <section className={classes.band}>
      <div className={classes.step}>
        <div className={picture && classes.row}>
          <div>
            <span className={classes.number} aria-hidden>
              {number}
            </span>
            <p className={classes.name}>{name}</p>
            <Title order={2} className={section.heading}>
              {title}
            </Title>
            <Text c="dimmed" className={section.lead}>
              {lead}
            </Text>
          </div>
          {picture && (
            <div className={classes.picture}>
              <Screenshot {...picture} framed />
            </div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
