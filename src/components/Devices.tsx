import { Group, Text, Title } from "@mantine/core";
import phoneRead from "../assets/screenshots/phone-read.webp";
import phoneStudy from "../assets/screenshots/phone-study.webp";
import phoneReadDark from "../assets/screenshots/phone-read-dark.webp";
import phoneStudyDark from "../assets/screenshots/phone-study-dark.webp";
import { platforms } from "../platforms";
import { Screenshot } from "./Screenshot";
import classes from "./Devices.module.css";

export function Devices() {
  return (
    <section className={classes.section}>
      <div className={classes.inner}>
        <div className={classes.copy}>
          <Title order={2} className={classes.heading}>
            Read at your desk, review on the bus
          </Title>
          <Text className={classes.lead}>
            Read, extract and grade cards on your phone as you do on your computer. Sign in on both
            and your texts, cards and progress follow you.
          </Text>
          <Group gap="lg" mt="xl">
            {platforms.map((platform) => (
              <Group key={platform.id} gap={8}>
                <platform.icon size={22} weight="fill" />
                <Text fw={500}>{platform.name}</Text>
              </Group>
            ))}
          </Group>
        </div>
        <div className={classes.phones}>
          <Screenshot
            light={phoneRead}
            dark={phoneReadDark}
            alt="An article with a highlighted extract in Amber on a phone"
            width={786}
            height={1600}
          />
          <Screenshot
            light={phoneStudy}
            dark={phoneStudyDark}
            alt="A diagram card with one label uncovered in Amber on a phone, above the buttons to grade it"
            width={786}
            height={1400}
          />
        </div>
      </div>
    </section>
  );
}
