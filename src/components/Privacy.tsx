import { Fragment, type ReactNode } from "react";
import { Anchor, List, Text, Title } from "@mantine/core";
import classes from "./Privacy.module.css";

/** A paragraph, or a list of points. `**bold**` and `[text](url)` work in both. */
type Block = string | string[];

// The same policy as the app's docs/LEGAL.md, which its sign-up screen links to: change both together.
const updated = "December 29, 2026";

const intro =
  "This privacy policy explains how Amber (\"we,\" \"us,\" or \"our\") collects, uses, and protects your personal data in compliance with regulations like the EU General Data Protection Regulation (GDPR). It covers the Amber app, its sync service and this website, amberapp.dev.";

const sections: { title: string; blocks: Block[] }[] = [
  {
    title: "In short",
    blocks: [
      [
        "Amber works without an account. Your library then stays on your device, and we never receive it.",
        "If you create an account, we store what's needed to run it and to sync your library between your devices.",
        "We don't sell your data, show ads, or use analytics in the app or on the website.",
      ],
    ],
  },
  {
    title: "What data do we collect?",
    blocks: [
      "**Without an account**, we collect nothing. Your library is a database on your own device.",
      "**With an account**, we collect the following:",
      [
        "First name, last name, email address and username",
        "Your password, stored only in a secure, hashed form",
        "If you sign in with Google: your name, email address and Google account ID, which Google gives us",
        "Your sign-in sessions, so you stay signed in and can sign out everywhere",
      ],
      "**Your library, if you sync:** the content you sync between your devices, such as your texts, extracts, cards, tags, review history and synced settings.",
      "**Server logs:** our servers record technical details of requests and account events (such as signing up or deleting an account), which can include your username, email address or IP address. We use them to keep the service working and secure.",
    ],
  },
  {
    title: "How do we collect your data?",
    blocks: [
      "You provide it when you register for an account, sign in with Google, or sync. You have full control over syncing: you can turn off syncing on start and close, and sync only when you ask for it.",
    ],
  },
  {
    title: "How do we use your data?",
    blocks: [
      "We use your data to:",
      [
        "Create your account and sign you in",
        "Keep your library the same on all your devices",
        "Send you emails about your account, such as a verification code or a notice that it was deleted",
        "Keep the service secure, and find and fix problems",
      ],
      "**Legal basis (EU GDPR):** we process your personal data to perform our contract with you (Article 6(1)(b)), and server logs in our legitimate interest in running a secure, reliable service (Article 6(1)(f)). For any optional processing, we will ask for your clear consent.",
    ],
  },
  {
    title: "Services Amber connects to",
    blocks: [
      "Some features send data from your device straight to another service, not through us. That service's own privacy policy then applies. All but the update check happen only when you use them:",
      [
        "**AI features** send what you write to them, the pictures you add, the text it concerns and, in the chat, the name and source of the item you have open (and its text, if it's a card), the cards already made from it, and what the assistant reads or finds in your library to answer you, to the provider you choose: OpenAI, Anthropic, Google Gemini or OpenRouter with your own API key, OpenAI with your ChatGPT account, Anthropic through the Claude Code on your computer, or Google through the Antigravity on your computer. With Antigravity, Google may use what is sent to improve its products, and people may review it, unless you turn that off in Antigravity. If you sign in with ChatGPT, OpenAI gives Amber your email address and the keys to use your plan, which stay on your device. With Ollama, they go to the Ollama server you run. You can turn AI off in the settings.",
        "**Importing a link** downloads that page and its images from the site it's on.",
        "**Anki sync** talks to Anki on the same computer.",
        "**Checking for updates** happens by itself on a computer, and asks GitHub for the latest version.",
      ],
    ],
  },
  {
    title: "Who processes data for us?",
    blocks: [
      "We use these companies to run the service. They process data only on our behalf:",
      [
        "**Hetzner:** servers, storage and backups",
        "**Lettermint:** sending account emails",
        "**Grafana Labs:** server logs and performance monitoring",
      ],
      "If you sign in with Google, Google also processes your sign-in under its own privacy policy.",
    ],
  },
  {
    title: "This website",
    blocks: [
      "amberapp.dev sets no cookies and has no analytics. It's hosted on GitHub Pages, and your browser asks GitHub for Amber's latest version, so GitHub receives your IP address. The version is remembered in your browser until you close the tab.",
    ],
  },
  {
    title: "How do we store your data, and for how long?",
    blocks: [
      "All data in transit is protected using TLS encryption.",
      "**Retention:** we keep your personal data for as long as your account is active. You can delete your account at any time in the app's settings, which removes your data from our live systems. Copies in our backups are overwritten within about 14 days.",
      "**Inactivity:** accounts with no sync activity for 6 consecutive months are automatically deleted, along with all their data. The library on your own device isn't affected.",
    ],
  },
  {
    title: "Marketing",
    blocks: [
      "We do not use your personal data for direct marketing. If this changes in the future, we will first obtain your explicit opt-in consent and provide you with a clear way to opt out at any time.",
    ],
  },
  {
    title: "Data breach notification",
    blocks: [
      "In the event of a personal data breach that poses a risk to your rights and freedoms, we will notify the relevant supervisory authority within 72 hours of becoming aware of it, as required by GDPR Article 33. Where the breach is likely to result in a high risk to you personally, we will also notify you directly without undue delay.",
    ],
  },
  {
    title: "What are your data protection rights?",
    blocks: [
      "Under the GDPR, you have the following rights:",
      [
        "**Access:** you can request copies of your personal data.",
        "**Rectification:** you can ask us to correct information you believe is inaccurate.",
        "**Erasure (\"right to be forgotten\"):** you can ask us to erase your personal data, or do it yourself at any time by deleting your account in the app.",
        "**Restriction:** you can ask us to restrict the processing of your personal data.",
        "**Portability:** you can ask us to transfer your data to another organization, or to you in a machine-readable format, under certain conditions.",
        "**Objection:** you can object to our processing of your personal data.",
      ],
      "If you make a request, we have one month to respond. You can also complain to your local data protection authority.",
    ],
  },
  {
    title: "Children",
    blocks: [
      "You must be at least 13 years old to create an account. If you are between 13 and 15, you need the consent of a parent or legal guardian where your country requires it.",
    ],
  },
  {
    title: "Changes to this policy",
    blocks: [
      "We keep this policy under regular review and place any updates on this page.",
    ],
  },
  {
    title: "How to contact us",
    blocks: [
      "For questions about this policy, or to exercise your rights, contact us through our [Discord community](https://discord.gg/krb7uWTQjt) or by opening an issue on [GitHub](https://github.com/ambercrew/amber/issues/new). Both are public, so leave personal details out and we'll arrange a private way to continue.",
    ],
  },
];

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/).map((part, index) => {
    const link = /^\[(.+)\]\((.+)\)$/.exec(part);
    if (link)
      return (
        <Anchor key={index} href={link[2]} inherit c="inherit" underline="always">
          {link[1]}
        </Anchor>
      );
    if (part.startsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export function Privacy() {
  return (
    <article className={classes.page}>
      <Title order={1} className={classes.title}>
        Privacy policy
      </Title>
      <Text c="dimmed">Last updated: {updated}</Text>
      <Text>{intro}</Text>
      {sections.map((section) => (
        <section key={section.title} className={classes.section}>
          <Title order={2} fz={22}>
            {section.title}
          </Title>
          {section.blocks.map((block, index) =>
            typeof block === "string" ? (
              <Text key={index}>{inline(block)}</Text>
            ) : (
              <List key={index} spacing={6} pr="md">
                {block.map((point) => (
                  <List.Item key={point}>{inline(point)}</List.Item>
                ))}
              </List>
            ),
          )}
        </section>
      ))}
    </article>
  );
}
