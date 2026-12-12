import { ConverterSection } from "./components/ConverterSection";
import { HistorySection } from "./components/HistorySection";
import { Card } from "./components/Card";

export default function App() {
  
  return (
    <main>
      <Card title="Pocket Exchange">
        <ConverterSection />
        <hr />
        <HistorySection  />
        <hr />
      </Card>
    </main>
  );
}