import { Button, Group, Text } from "@mantine/core";
import { AppStoreLogo, GooglePlayLogo, WindowsLogo } from "@phosphor-icons/react";
import { FlatpakIcon, SnapcraftIcon } from "./icons/StoreIcons";
import classes from "./ComingStores.module.css";

/** Once Amber is in a store, turn its button into a link (`component="a"`, `href`) and move it out of here. */
const stores = [
  { name: "Google Play", icon: <GooglePlayLogo size={20} weight="fill" /> },
  { name: "App Store (iPhone, iPad)", icon: <AppStoreLogo size={20} weight="fill" /> },
  { name: "Microsoft Store", icon: <WindowsLogo size={20} weight="fill" /> },
  { name: "Snap Store", icon: <SnapcraftIcon /> },
  { name: "Flatpak", icon: <FlatpakIcon /> },
];

export function ComingStores() {
  return (
    <div className={classes.row}>
      <Text fw={600}>Coming soon</Text>
      <Group gap="sm">
        {stores.map((store) => (
          <Button key={store.name} disabled leftSection={store.icon} className={classes.store}>
            {store.name}
          </Button>
        ))}
      </Group>
    </div>
  );
}
