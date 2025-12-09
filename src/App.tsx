import { Select } from "./Select";
import { useState } from "react";
import type { selectoption } from "./Select";
const options = [
  { label: "Option 1", value: 1 },
  { label: "Option 2", value: 2 },
  { label: "Option 3", value: 3 },
];
function App() {
  const [value1, setValue1] = useState<selectoption[]>([options[0]]);
  const [value2, setValue2] = useState<selectoption | undefined>(options[0]);
  return (
    <>
      <Select
        multiple
        options={options}
        value={value1}
        onChange={(o) => setValue1(o || [])}
      />
      <br />
      <Select options={options} value={value2} onChange={(o) => setValue2(o)} />
    </>
  );
}

export default App;
