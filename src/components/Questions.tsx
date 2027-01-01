import { Accordion, Anchor, Text } from "@mantine/core";
import { DISCORD_HREF, GITHUB_HREF } from "../constants";
import { Section } from "./Section";
import classes from "./Questions.module.css";

const questions = [
  {
    question: "What is incremental reading?",
    answer:
      "You read several texts in short sessions spread over days, pull out the passages that matter and turn them into flashcards. Each comes back on its own schedule, so you read a lot and still remember it.",
  },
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
    question: "Can I turn off the recall questions?",
    answer:
      "Yes. You can skip any of them, or turn them off in the study profile of a subject.",
  },
  {
    question: "Do I need AI to use Amber?",
    answer:
      "No. Everything else works without it, and you can turn it off in the settings.",
  },
  {
    question: "Do I have to pay extra for the AI tutor?",
    answer:
      "Not if you have a plan it can use: ChatGPT (usually a paid plan), or on a computer, Claude through Claude Code or a Google account through Antigravity. Ollama is free and runs on your own computer. With an API key for OpenAI, Anthropic, Gemini or OpenRouter, you pay that company for what you use.",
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
