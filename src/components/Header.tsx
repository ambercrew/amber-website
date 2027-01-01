import { ActionIcon, Anchor, Box, Button, Group } from "@mantine/core";
import { useHeadroom } from "@mantine/hooks";
import { DownloadSimple } from "@phosphor-icons/react";
import { GithubIcon } from "./icons/GithubIcon";
import { DiscordIcon } from "./icons/DiscordIcon";
import { DISCORD_HREF, GITHUB_HREF } from "../constants";
import icon from "../assets/icon.svg";
import classes from "./Header.module.css";

const links = [
  { href: GITHUB_HREF, label: "GitHub", icon: <GithubIcon size={20} /> },
  { href: DISCORD_HREF, label: "Discord", icon: <DiscordIcon size={20} /> },
];

export function Header() {
  // Hide on scroll down, reveal on scroll up; always shown near the top.
  const { pinned } = useHeadroom({ fixedAt: 120 });

  return (
    <Box component="header" className={classes.header} data-hidden={!pinned || undefined}>
      <Anchor href="/#top" underline="never" c="inherit">
        <Group gap={10} wrap="nowrap">
          <img src={icon} alt="" width={26} height={26} />
          <span className={classes.logo}>Amber</span>
        </Group>
      </Anchor>

      <Group gap={4} wrap="nowrap">
        {links.map((link) => (
          <ActionIcon
            key={link.label}
            component="a"
            href={link.href}
            variant="subtle"
            color="gray"
            size={40}
            radius="md"
            aria-label={link.label}
          >
            {link.icon}
          </ActionIcon>
        ))}
        <Button
          component="a"
          href="/#download"
          radius="md"
          ml="xs"
          className={classes.download}
          leftSection={<DownloadSimple size={16} weight="bold" />}
        >
          Download
        </Button>
      </Group>
    </Box>
  );
}
