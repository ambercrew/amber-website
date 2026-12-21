import { SimpleGrid, Text } from "@mantine/core";
import {
  ArrowsLeftRight,
  BookmarkSimple,
  ChartBar,
  ClockCounterClockwise,
  Command,
  FileArrowDown,
  HardDrives,
  Image,
  MagnifyingGlass,
  MathOperations,
  Quotes,
  SlidersHorizontal,
} from "@phosphor-icons/react";
import { Section } from "./Section";
import classes from "./Features.module.css";

const features = [
  {
    icon: FileArrowDown,
    title: "Imports what you already read",
    body: "PDF, EPUB, Word, Markdown, HTML and text files, and web pages.",
  },
  {
    icon: ChartBar,
    title: "See your progress",
    body: "Today's study time, a year of activity and a forecast of what's coming due.",
  },
  {
    icon: BookmarkSimple,
    title: "Never lose your place",
    body: "Amber remembers where you stopped, and marks let you jump between spots.",
  },
  {
    icon: ArrowsLeftRight,
    title: "Works with Anki",
    body: "Import decks, or sync cards and reviews both ways on your computer.",
  },
  {
    icon: Image,
    title: "Image occlusion",
    body: "Cover the labels on a diagram and get one card for each.",
  },
  {
    icon: MathOperations,
    title: "Math, code and tables",
    body: "Equations, highlighted code and tables work in your texts and on your cards.",
  },
  {
    icon: Quotes,
    title: "Sources kept for you",
    body: "Every extract and card knows the book, article or page it came from.",
  },
  {
    icon: SlidersHorizontal,
    title: "Study profiles",
    body: "Give each subject its own retention goal, daily limit and reading pace.",
  },
  {
    icon: MagnifyingGlass,
    title: "Search everything",
    body: "Find any phrase in your texts and cards, and save the searches you repeat.",
  },
  {
    icon: Command,
    title: "Quick from the keyboard",
    body: "A command palette and shortcuts cover reading, extracting and reviewing.",
  },
  {
    icon: ClockCounterClockwise,
    title: "Room for mistakes",
    body: "Automatic backups, and a trash that keeps deleted items for as long as you choose.",
  },
  {
    icon: HardDrives,
    title: "Your library is yours",
    body: "It lives in a database on your device and works offline. Sign in only if you want to sync.",
  },
];

export function Features() {
  return (
    <Section
      id="features"
      title="Calm on the surface, serious underneath"
      lead="The screen stays clear while you read. The rest is there when you reach for it."
    >
      <SimpleGrid
        cols={{ base: 2, sm: 3, lg: 4 }}
        spacing={{ base: "lg", md: 40 }}
        verticalSpacing={28}
        className={classes.grid}
      >
        {features.map((feature) => (
          <div key={feature.title}>
            <feature.icon size={22} className={classes.icon} />
            <Text fw={600} mt={8} mb={4}>
              {feature.title}
            </Text>
            <Text c="dimmed" lh={1.5} fz="sm">
              {feature.body}
            </Text>
          </div>
        ))}
      </SimpleGrid>
    </Section>
  );
}
