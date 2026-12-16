export default function BillInput({ price, setPrice }) {
  return (
    <div>
      <span>how much was the bill?</span>
      <input
        type="text"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      ></input>
    </div>
  );
}
