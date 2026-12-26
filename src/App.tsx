import { Box } from "@mantine/core";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { Recall } from "./components/Recall";
import { Features } from "./components/Features";
import { Devices } from "./components/Devices";
import { Questions } from "./components/Questions";
import { DownloadSection } from "./components/DownloadSection";
import { Footer } from "./components/Footer";
import { NotFound } from "./components/NotFound";
import { Privacy } from "./components/Privacy";
import { DownloadProvider } from "./DownloadProvider";
import type { PageId } from "./pages";

export default function App({ page }: { page: PageId }) {
  return (
    <Box bg="var(--mantine-color-body)">
      <Header />
      <main>
        {page === "home" && <Home />}
        {page === "privacy" && <Privacy />}
        {page === "notFound" && <NotFound />}
      </main>
      <Footer />
    </Box>
  );
}

function Home() {
  return (
    <DownloadProvider>
      <Hero />
      <HowItWorks />
      <Recall />
      <Features />
      <Devices />
      <DownloadSection />
      <Questions />
    </DownloadProvider>
  );
}
