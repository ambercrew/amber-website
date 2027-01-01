import { Box } from "@mantine/core";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Steps } from "./components/Steps";
import { AiTutor } from "./components/AiTutor";
import { More } from "./components/More";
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
      <Steps />
      <AiTutor />
      <More />
      <Devices />
      <Questions />
      <DownloadSection />
    </DownloadProvider>
  );
}
