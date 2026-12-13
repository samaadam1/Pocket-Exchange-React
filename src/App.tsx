import { ConverterSection } from "./components/ConverterSection";
import { HistorySection } from "./components/HistorySection";
import { Card } from "./components/Card";
import { useHistorySync } from "./hooks/useHistorySync";
import { useRates } from "./hooks/useRates";

export default function App() {
  useRates();
  useHistorySync();
  return (
    <main>
      <Card title="Pocket Exchange">
        <ConverterSection />
        <hr />
        <HistorySection />
        <hr />
      </Card>
    </main>
  );
}