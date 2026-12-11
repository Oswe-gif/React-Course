export default function Stats({ items }) {
  if (!items.length)
    return (
      <p className="footer">
        <em>Start adding some items to your packing list 🤟</em>
      </p>
    );

  const numItems = items.length;
  const packedItems = items.reduce(
    (acc, item) => (item.packed ? acc + 1 : acc),
    0,
  );

  const percentaje = Math.round((packedItems / numItems) * 100);
  return (
    <footer className="stats">
      <em>
        {percentaje === 100
          ? "you got everything! Ready to go"
          : "👜 You have" +
            numItems +
            "items on your list, and you already packed" +
            packedItems}
      </em>
    </footer>
  );
}
