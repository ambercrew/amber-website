import { MantineProvider } from "@mantine/core";
import { theme, cssVariablesResolver } from "./theme";
import type { PageId } from "./pages";
import App from "./App";

export function Root({ page }: { page: PageId }) {
  return (
    <MantineProvider
      theme={theme}
      cssVariablesResolver={cssVariablesResolver}
      defaultColorScheme="auto"
    >
      <App page={page} />
    </MantineProvider>
  );
}
