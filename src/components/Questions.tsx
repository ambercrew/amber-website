import { Accordion, Anchor, Text } from "@mantine/core";
import { DISCORD_HREF, GITHUB_HREF } from "../constants";
import { Section } from "./Section";
import classes from "./Questions.module.css";

const questions = [
  {
    question: "I've never tried incremental reading. Is Amber hard to learn?",
    answer:
      "No. Import one article, read it, and extract a sentence or two. The defaults take care of scheduling, and you can go deeper when you want to.",
  },
  {
    question: "Is it really free?",
    answer: "Yes. The app is free and its code is open source under the MIT license.",
  },
  {
    question: "Do I need an account?",
    answer:
      "No. Amber keeps your library on your device. You only sign in to sync it between devices.",
  },
  {
    question: "I already use Anki. Do I have to switch?",
    answer:
      "No. Amber can sync with Anki on your computer, so cards you make while reading can still be reviewed there.",
  },
  {
    question: "Do I need AI to use Amber?",
    answer:
      "No. Everything else works without it, and you can turn it off in the settings. To use the AI tutor, set up Ollama on your own computer, or add your own key for OpenAI, Gemini or OpenRouter.",
  },
  {
    question: "Is there an iPhone or iPad app?",
    answer: "It's coming. For now, Amber runs on Windows, macOS, Linux and Android.",
  },
];

export function Questions() {
  return (
    <Section id="questions" tinted title="Questions">
      <Accordion variant="separated" radius="md" className={classes.list}>
        {questions.map(({ question, answer }) => (
          <Accordion.Item key={question} value={question}>
            <Accordion.Control>
              <Text fw={600}>{question}</Text>
            </Accordion.Control>
            <Accordion.Panel>
              <Text c="dimmed" lh={1.6}>
                {answer}
              </Text>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
      <Text c="dimmed" mt="lg">
        Something else? Ask on{" "}
        <Anchor href={DISCORD_HREF} inherit c="inherit" underline="always">
          Discord
        </Anchor>{" "}
        or{" "}
        <Anchor href={`${GITHUB_HREF}/issues`} inherit c="inherit" underline="always">
          GitHub
        </Anchor>
        .
      </Text>
    </Section>
  );
}
