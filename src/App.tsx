import { ConverterSection } from "./components/ConverterSection";
import { HistorySection } from "./components/HistorySection";
import { Card } from "./components/Card";
import { useHistorySync } from "./hooks/useHistorySync";
import { useLoadRates } from "./hooks/useLoadRates";

export default function App() {
  useLoadRates();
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