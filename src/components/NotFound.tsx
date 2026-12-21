import { Button, Stack, Text, Title } from "@mantine/core";

export function NotFound() {
  return (
    <Stack align="center" justify="center" ta="center" px="md" mih="60vh">
      <Title order={1}>This page doesn't exist</Title>
      <Text c="dimmed">The link may be old, or have a typo in it.</Text>
      <Button component="a" href="/">
        Go to Amber's home page
      </Button>
    </Stack>
  );
}
