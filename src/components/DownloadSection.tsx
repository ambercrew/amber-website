import { Anchor, Badge, Button, Group, Paper, SimpleGrid, Text, Title, VisuallyHidden } from "@mantine/core";
import { DownloadSimple } from "@phosphor-icons/react";
import { RELEASES_HREF } from "../constants";
import { useDownload } from "../DownloadProvider";
import { platforms, type Platform } from "../platforms";
import { formatSize } from "../release";
import { ComingStores } from "./ComingStores";
import { Section } from "./Section";
import classes from "./DownloadSection.module.css";

export function DownloadSection() {
  const { release, device } = useDownload();
  // The visitor's own system comes first, so on a phone it isn't below the others.
  const ordered = [...platforms].sort(
    (a, b) => Number(b.id === device.platform) - Number(a.id === device.platform),
  );
  const released = new Date(release.publishedAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <Section
      id="download"
      title="Download Amber"
      lead={`Version ${release.version}, released ${released}. Free, with no account needed.`}
    >
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="lg" className={classes.grid}>
        {ordered.map((platform) => (
          <PlatformCard key={platform.id} platform={platform} />
        ))}
      </SimpleGrid>
      <ComingStores />
      <Text fz="sm" c="dimmed" mt="lg">
        Looking for an older version or the release notes?{" "}
        <Anchor href={RELEASES_HREF} inherit c="inherit" underline="always">
          See all releases on GitHub
        </Anchor>
      </Text>
    </Section>
  );
}

function PlatformCard({ platform }: { platform: Platform }) {
  const { release, device } = useDownload();
  const isYours = device.platform === platform.id;
  const formats = platform.formats.filter(({ id }) => release.assets[id]);

  return (
    <Paper p="lg" radius="lg" className={classes.card} data-yours={isYours || undefined}>
      <Group justify="space-between" wrap="nowrap" gap="xs" mb="lg">
        <Group gap={10} wrap="nowrap">
          <platform.icon size={30} weight="fill" />
          <Title order={3} fz={20}>
            {platform.name}
          </Title>
        </Group>
        {isYours && <Badge variant="light" size="sm" className={classes.badge}>Your device</Badge>}
      </Group>
      {formats.length === 0 && (
        <Anchor href={RELEASES_HREF} fz="sm">
          Find it on GitHub
        </Anchor>
      )}
      {formats.map((format, index) => {
        const suggested = isYours ? format.id === device.format : index === 0;
        return (
          <Button
            key={format.id}
            component="a"
            href={release.assets[format.id]!.url}
            variant={isYours && suggested ? "filled" : "default"}
            fullWidth
            justify="space-between"
            rightSection={<DownloadSimple size={18} weight="bold" />}
            className={classes.format}
          >
            <span className={classes.label}>
              <span>
                {format.name} <VisuallyHidden>for {platform.name} </VisuallyHidden>
                <span className={classes.extension}>{format.extension}</span>
              </span>
              <span className={classes.hint}>
                {format.hint}, {formatSize(release.assets[format.id]!.size)}
              </span>
            </span>
          </Button>
        );
      })}
    </Paper>
  );
}
