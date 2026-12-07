import { useConverterStore } from "./hooks/useConverterStore";
import { ConverterSection } from "./components/ConverterSection";
import { HistorySection } from "./components/HistorySection";
import { Card } from "./components/Card";

export default function App() {
  const { state, setState, rates } = useConverterStore();

  return (
    <main>
      <Card title="Pocket Exchange">
        <ConverterSection state={state} setState={setState} rates={rates} />
        <hr />
        <HistorySection state={state} setState={setState} rates={rates} />
        <hr />
      </Card>
    </main>
  );
}