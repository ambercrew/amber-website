import { ActionIcon, Anchor, Button, Group, Menu, Stack, Text } from "@mantine/core";
import { CaretDown, DownloadSimple } from "@phosphor-icons/react";
import { useDownload } from "../DownloadProvider";
import { platforms } from "../platforms";
import { formatSize } from "../release";
import classes from "./SmartDownload.module.css";

/** Downloads the file that suits the visitor's device, with every other one a menu away. */
export function SmartDownload() {
  const { release, device } = useDownload();
  const platform = platforms.find(({ id }) => id === device.platform);
  const format = platform?.formats.find(({ id }) => id === device.format);
  const asset = format && release.assets[format.id];
  const Icon = platform && asset ? platform.icon : DownloadSimple;
  const intel = release.assets.dmgIntel;

  return (
    <Stack gap={10} align="center">
      <Group gap={1} wrap="nowrap" className={classes.split}>
        <Button
          component="a"
          href={asset ? asset.url : "#download"}
          size="lg"
          className={classes.main}
          leftSection={<Icon size={22} weight="fill" />}
        >
          {platform && asset ? `Download for ${platform.name}` : "Download Amber"}
        </Button>
        <Menu position="bottom-end" width={320} shadow="md" radius="md">
          <Menu.Target>
            <ActionIcon size={50} className={classes.more} aria-label="Choose another download">
              <CaretDown size={16} weight="bold" />
            </ActionIcon>
          </Menu.Target>
          <Menu.Dropdown>
            {platforms.map((option) => (
              <div key={option.id}>
                <Menu.Label>{option.name}</Menu.Label>
                {option.formats.map((item) => {
                  const file = release.assets[item.id];
                  return (
                    file && (
                      <Menu.Item
                        key={item.id}
                        component="a"
                        href={file.url}
                        leftSection={<option.icon size={18} weight="fill" />}
                        rightSection={
                          <Text span fz="xs" c="dimmed">
                            {item.extension}
                          </Text>
                        }
                      >
                        {item.name}
                      </Menu.Item>
                    )
                  );
                })}
              </div>
            ))}
          </Menu.Dropdown>
        </Menu>
      </Group>

      <Text fz="sm" c="dimmed" ta="center" className={classes.note}>
        {format && asset ? (
          <>
            {format.name} ({format.extension}), {formatSize(asset.size)}, version {release.version}
            {format.id === "dmgArm" && intel && (
              <>
                {". "}
                <Anchor href={intel.url} inherit c="inherit" underline="always">
                  Have an Intel Mac?
                </Anchor>
              </>
            )}
          </>
        ) : device.platform === "ios" ? (
          "The iPhone and iPad app is coming. For now, get Amber on your computer or Android device."
        ) : (
          `Version ${release.version} for Windows, macOS, Linux and Android`
        )}
      </Text>
    </Stack>
  );
}
