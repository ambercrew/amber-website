import { Kbd } from "@mantine/core";
import activity from "../assets/screenshots/close-activity.webp";
import activityDark from "../assets/screenshots/close-activity-dark.webp";
import browser from "../assets/screenshots/close-browser.webp";
import browserDark from "../assets/screenshots/close-browser-dark.webp";
import { useDownload } from "../DownloadProvider";
import { Screenshot } from "./Screenshot";
import { Section } from "./Section";
import { Tile } from "./Tile";
import classes from "./More.module.css";

const shortcuts = [
  { name: "Command palette", keys: ["K"] },
  { name: "Extract", keys: ["⇧", "X"] },
  { name: "Hide words", keys: ["⇧", "C"] },
  { name: "Ask the AI", keys: ["J"] },
];

export function More() {
  const { device } = useDownload();
  const modifier = device.platform === "mac" ? "⌘" : "Ctrl";

  return (
    <Section id="features" title="More in Amber">
      <div className={classes.tiles}>
        <Tile
          title="Works with Anki"
          body="Import your decks, or sync cards, reviews and due dates both ways with Anki on your computer."
        />
        <Tile
          title="Yours, and offline"
          body="Your library stays on your device. You only need an account to sync between devices."
        />
        <Tile
          title="Watch it add up"
          body="Home shows today's study, your streaks and your whole year."
          className={classes.activity}
        >
          <div className={classes.frame}>
            <Screenshot
              light={activity}
              dark={activityDark}
              alt="A year of study activity, with the days studied and the longest and current streaks"
              width={1384}
              height={472}
            />
          </div>
        </Tile>
        <Tile
          title="Find anything, change it all at once"
          body="Filter your library by phrase, tag, due date or priority. Then reschedule, tag or study the results."
          className={classes.browser}
        >
          <div className={classes.frame}>
            <Screenshot
              light={browser}
              dark={browserDark}
              alt="Amber's Browser with filters by type and tag, three results selected, and the menu of what to do with them"
              width={2328}
              height={764}
            />
          </div>
        </Tile>
        <Tile
          title="Made for the keyboard"
          body="Shortcuts for reading, extracting and reviewing, and a command palette for the rest."
          className={classes.keyboard}
        >
          <dl className={classes.shortcuts}>
            {shortcuts.map(({ name, keys }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>
                  {[modifier, ...keys].map((key) => (
                    <Kbd key={key}>{key}</Kbd>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Tile>
      </div>
    </Section>
  );
}
