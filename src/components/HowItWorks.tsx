import { useRef, useState } from "react";
import { Button, List, Tabs, Text, Title } from "@mantine/core";
import { ArrowRight, DownloadSimple } from "@phosphor-icons/react";
import importing from "../assets/screenshots/import.webp";
import importingDark from "../assets/screenshots/import-dark.webp";
import read from "../assets/screenshots/read.webp";
import readDark from "../assets/screenshots/read-dark.webp";
import extract from "../assets/screenshots/extract.webp";
import extractDark from "../assets/screenshots/extract-dark.webp";
import cards from "../assets/screenshots/close-cards.webp";
import cardsDark from "../assets/screenshots/close-cards-dark.webp";
import review from "../assets/screenshots/close-review.webp";
import reviewDark from "../assets/screenshots/close-review-dark.webp";
import { Screenshot } from "./Screenshot";
import { Section } from "./Section";
import classes from "./HowItWorks.module.css";

/** In the order a reader does them, following one article all the way. */
const steps = [
  {
    id: "import",
    name: "Import",
    title: "Start with something you want to learn",
    body: "Add a web page, a book or a PDF, or several at once. Give them a priority, and Amber fits them in around everything else you're reading.",
    points: [
      "Paste a link, drop a file or bring your Anki decks",
      "Keep a PDF as it is, or turn it into clean text",
      "Split a long book into chapters",
    ],
    light: importing,
    dark: importingDark,
    alt: "Amber's import window with a web page, an EPUB and a PDF ready to import, and their folder, tags and priority below",
    width: 1720,
    height: 1280,
  },
  {
    id: "read",
    name: "Read",
    title: "Read a little, and stop anywhere",
    body: "A clean page with nothing in the way. Amber bookmarks where you stop and brings the text back another day, so you can have many on the go.",
    points: [
      "Pick up exactly where you left off",
      "See what you've already extracted, highlighted in the text",
      "Get asked what you remember after a section, or turn that off",
    ],
    light: read,
    dark: readDark,
    alt: "An article open partway, with a bookmark at the reading position, two highlighted extracts, a table of contents, and a box asking what you remember",
    width: 2080,
    height: 1520,
  },
  {
    id: "extract",
    name: "Extract",
    title: "Pull out what's worth keeping",
    body: "Select a passage and press Extract. It becomes a note of its own that comes back later, still linked to where you found it.",
    points: [
      "Collect several passages into one extract",
      "Capture a figure from a PDF as an image",
      "Trim it closer to the idea each time it comes up",
    ],
    light: extract,
    dark: extractDark,
    alt: "A selected sentence with Amber's menu above it: Extract, Collect, Cloze, AI context and AI cards",
    width: 1536,
    height: 1110,
  },
  {
    id: "cards",
    name: "Make cards",
    title: "Turn it into a card in two steps",
    body: "Select the words you want to remember and press Cloze. They're hidden when the card comes up, and the rest of the sentence is your question.",
    points: [
      "Or write a question and answer of your own",
      "Cover parts of a picture to learn diagrams and maps",
      "Or ask the AI tutor to draft one for you to approve",
    ],
    light: cards,
    dark: cardsDark,
    alt: "The last words of a sentence selected, with a menu below them: Extract, Collect, Cloze, AI context and AI cards",
    width: 1232,
    height: 660,
  },
  {
    id: "review",
    name: "Review",
    title: "One queue for everything you're learning",
    body: "Each day, one queue holds the texts, extracts and cards that are due, ordered by priority. If you run out of time, it's mostly the small stuff that waits.",
    points: [
      "FSRS brings each card back just before you'd forget it",
      "Tune the schedule to your own review history",
      "Study everything, or only one subject or search",
    ],
    light: review,
    dark: reviewDark,
    alt: "Amber's study queue with nine items due, beside a card with its answer shown and the Again, Hard, Good and Easy buttons",
    width: 1600,
    height: 1160,
  },
];

export function HowItWorks() {
  const [step, setStep] = useState<string | null>(steps[0].id);
  const listRef = useRef<HTMLDivElement>(null);

  // Focus goes to the step's tab, as the button pressed is hidden with the step it belongs to.
  function goTo(index: number) {
    setStep(steps[index].id);
    listRef.current?.querySelectorAll<HTMLElement>('[role="tab"]')[index].focus();
  }

  return (
    <Section
      id="how"
      tinted
      title="From first read to long-term memory"
      lead="You read an article, and a month later most of it is gone. With incremental reading, you work through many texts in small sessions, and meet the best parts again before you forget them. Follow one article through Amber."
    >
      <Tabs value={step} onChange={setStep} variant="pills" radius="xl" className={classes.tabs}>
        <Tabs.List ref={listRef} aria-label="Steps">
          {steps.map(({ id, name }, index) => (
            <Tabs.Tab
              key={id}
              value={id}
              leftSection={<span className={classes.number}>{index + 1}</span>}
            >
              {name}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {steps.map((item, index) => {
          const next = steps[index + 1];
          return (
            <Tabs.Panel key={item.id} value={item.id}>
              <div className={classes.step}>
                <div>
                  <Title order={3} className={classes.title}>
                    {item.title}
                  </Title>
                  <Text c="dimmed" fz="lg" lh={1.6}>
                    {item.body}
                  </Text>
                  <List spacing="xs" className={classes.points}>
                    {item.points.map((point) => (
                      <List.Item key={point}>{point}</List.Item>
                    ))}
                  </List>
                  {next ? (
                    <Button
                      variant="default"
                      mt="xl"
                      rightSection={<ArrowRight size={16} weight="bold" />}
                      onClick={() => goTo(index + 1)}
                    >
                      Next: {next.name}
                    </Button>
                  ) : (
                    <Button
                      component="a"
                      href="#download"
                      mt="xl"
                      leftSection={<DownloadSimple size={16} weight="bold" />}
                    >
                      Try it yourself
                    </Button>
                  )}
                </div>
                <div className={classes.stage}>
                  <div className={classes.frame}>
                    <Screenshot
                      light={item.light}
                      dark={item.dark}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                    />
                  </div>
                </div>
              </div>
            </Tabs.Panel>
          );
        })}
      </Tabs>
    </Section>
  );
}
