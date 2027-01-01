import { Text, Title } from "@mantine/core";
import tutor from "../assets/screenshots/close-tutor.webp";
import tutorDark from "../assets/screenshots/close-tutor-dark.webp";
import phoneTutor from "../assets/screenshots/phone-tutor.webp";
import phoneTutorDark from "../assets/screenshots/phone-tutor-dark.webp";
import { Screenshot } from "./Screenshot";
import section from "./Section.module.css";
import classes from "./AiTutor.module.css";

const abilities = [
  { title: "Explains what you're reading", body: "Ask about the text you have open." },
  { title: "Finds what you saved", body: "It links to the texts and cards it used." },
  { title: "Drafts cards for you", body: "Edit, approve or reject each one." },
];

export function AiTutor() {
  return (
    <section id="ai" className={classes.section}>
      <div className={classes.inner}>
        <div>
          <Title order={2} className={section.heading}>
            An AI tutor that knows your material
          </Title>
          <Text c="dimmed" className={section.lead}>
            Stuck on a paragraph? Ask.
          </Text>
          <ul className={classes.abilities}>
            {abilities.map(({ title, body }) => (
              <li key={title}>
                <Title order={3} className={classes.title}>
                  {title}
                </Title>
                <Text c="dimmed">{body}</Text>
              </li>
            ))}
          </ul>
          <p className={classes.plans}>
            <strong>Use the AI plan you already have,</strong> such as ChatGPT or Claude. An API key
            or a model on your own computer works too.
          </p>
        </div>
        <div className={classes.picture}>
          <Screenshot
            framed
            light={tutor}
            dark={tutorDark}
            alt="The AI tutor beside an article, answering a question about it with a link to a saved extract, then asking to create a card"
            width={1680}
            height={1784}
            phone={{ light: phoneTutor, dark: phoneTutorDark, width: 586, height: 1350 }}
          />
        </div>
      </div>
    </section>
  );
}
