import { Box, Button, Group, Stack, Text, Title } from "@mantine/core";
import { DISCORD_HREF, GITHUB_HREF } from "../constants";
import main from "../assets/screenshots/main.webp";
import mainDark from "../assets/screenshots/main-dark.webp";
import phoneRead from "../assets/screenshots/phone-read.webp";
import phoneReadDark from "../assets/screenshots/phone-read-dark.webp";
import { DiscordIcon } from "./icons/DiscordIcon";
import { GithubIcon } from "./icons/GithubIcon";
import { Screenshot } from "./Screenshot";
import { SmartDownload } from "./SmartDownload";
import classes from "./Hero.module.css";

export function Hero() {
  return (
    <Box className={classes.hero}>
      <Stack align="center" gap="lg" ta="center">
        <Text className={classes.eyebrow}>An incremental reading app, free and open source</Text>
        <Title order={1} className={classes.title}>
          Remember what you <span className={classes.accent}>read</span>
        </Title>
        <Text c="dimmed" className={classes.subtitle}>
          Save the best parts of your books, articles and PDFs, and Amber brings them back before you
          forget them.
        </Text>
        <SmartDownload />
        <Group gap="xs" justify="center">
          <Button
            component="a"
            href={DISCORD_HREF}
            variant="subtle"
            color="gray"
            leftSection={<DiscordIcon size={17} />}
          >
            Join the Discord
          </Button>
          <Button
            component="a"
            href={GITHUB_HREF}
            variant="subtle"
            color="gray"
            leftSection={<GithubIcon size={17} />}
          >
            View the source
          </Button>
        </Group>
      </Stack>

      <Box className={classes.frame}>
        <Screenshot
          light={main}
          dark={mainDark}
          alt="An article open in Amber, with the passages extracted from it highlighted in the text"
          width={2560}
          height={1600}
          phone={{ light: phoneRead, dark: phoneReadDark, width: 786, height: 1600 }}
          framed
          priority
        />
      </Box>
    </Box>
  );
}
