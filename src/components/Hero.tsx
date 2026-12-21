import { Box, Button, Stack, Text, Title } from "@mantine/core";
import { GITHUB_HREF } from "../constants";
import main from "../assets/screenshots/main.webp";
import mainDark from "../assets/screenshots/main-dark.webp";
import phoneRead from "../assets/screenshots/phone-read.webp";
import phoneReadDark from "../assets/screenshots/phone-read-dark.webp";
import { GithubIcon } from "./icons/GithubIcon";
import { Screenshot } from "./Screenshot";
import { SmartDownload } from "./SmartDownload";
import classes from "./Hero.module.css";

export function Hero() {
  return (
    <Box className={classes.hero}>
      <Stack align="center" gap="lg" ta="center">
        <Title order={1} className={classes.title}>
          Remember what you <span className={classes.accent}>read</span>
        </Title>
        <Text c="dimmed" className={classes.subtitle}>
          Amber is a free, open-source app for incremental reading. Keep the best parts of your
          articles, books and PDFs, turn them into flashcards, and review each one just before
          you'd forget it.
        </Text>
        <SmartDownload />
        <Button
          component="a"
          href={GITHUB_HREF}
          variant="subtle"
          color="gray"
          leftSection={<GithubIcon size={17} />}
        >
          View the source on GitHub
        </Button>
      </Stack>

      <Box className={classes.frame}>
        <Screenshot
          light={main}
          dark={mainDark}
          alt="An article open in Amber, with the passages extracted from it highlighted in the text"
          width={2560}
          height={1600}
          phone={{ light: phoneRead, dark: phoneReadDark, width: 786, height: 1600 }}
          priority
        />
      </Box>
    </Box>
  );
}
