import { useState } from "react";
import BillInput from "./components/BillInput";
import SelectPercentaje from "./components/SelectPercentaje";

export default function App() {
  const [price, setPrice] = useState("0");
  const priceToCompute = Number(price) || 0;
  const [ownService, setOwnService] = useState(0);
  const [friendService, setFriendService] = useState(0);
  const tip = priceToCompute * ((ownService + friendService) / 2);
  const options = (
    <>
      <option value={0}>0%</option>
      <option value={0.05}>5%</option>
      <option value={0.1}>10%</option>
      <option value={0.2}>20%</option>
    </>
  );

  function handleReset() {
    setPrice("0");
    setOwnService(0);
    setFriendService(0);
  }

  return (
    <div className="App">
      <BillInput price={price} setPrice={setPrice}></BillInput>
      <SelectPercentaje
        text={"How did you like the service?"}
        value={ownService}
        setValue={setOwnService}
      >
        {options}
      </SelectPercentaje>

      <SelectPercentaje
        text={"How did your friend like the service?"}
        value={friendService}
        setValue={setFriendService}
      >
        {options}
      </SelectPercentaje>

      {priceToCompute !== 0 && (
        <>
          <h1>
            You pay ${priceToCompute + tip} (${priceToCompute} + ${tip})
          </h1>
          <button onClick={handleReset}>Reset</button>
        </>
      )}
    </div>
  );
}
