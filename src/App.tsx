import {useConverterStore} from "./hooks/useConverterStore";
import { ConverterSection } from "./components/ConverterSection";
import { HistorySection } from "./components/HistorySection";
export function App() {
  const { state, setState, rates} = useConverterStore();

  return (
    <main>
      <ConverterSection state={state} setState={setState} rates={rates} />
      <HistorySection state={state} setState={setState} rates={rates} />
    </main>
  );
}