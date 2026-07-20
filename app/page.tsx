import { SpeechProvider } from "@/components/SpeechProvider";
import { WordExplorer } from "@/components/WordExplorer";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <SpeechProvider>
      <main className="flex-1">
        <WordExplorer />
      </main>
      <Footer />
    </SpeechProvider>
  );
}
