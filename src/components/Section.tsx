import type { ReactNode } from "react";
import { Box, Text, Title } from "@mantine/core";
import classes from "./Section.module.css";

type SectionProps = {
  id?: string;
  title: string;
  lead?: string;
  /** Sits on the grey of the app's sidebar, to set it apart from its neighbours. */
  tinted?: boolean;
  children: ReactNode;
};

export function Section({ id, title, lead, tinted, children }: SectionProps) {
  return (
    <Box component="section" id={id} className={classes.section} data-tinted={tinted || undefined}>
      <Box className={classes.inner}>
        <Title order={2} className={classes.heading}>
          {title}
        </Title>
        {lead && (
          <Text c="dimmed" className={classes.lead}>
            {lead}
          </Text>
        )}
        {children}
      </Box>
    </Box>
  );
}
