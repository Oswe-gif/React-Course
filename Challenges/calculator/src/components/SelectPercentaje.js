export default function SelectPercentaje({ text, value, setValue, children }) {
  return (
    <div>
      <span>{text}</span>
      <select value={value} onChange={(e) => setValue(Number(e.target.value))}>
        {children}
      </select>
    </div>
  );
}
