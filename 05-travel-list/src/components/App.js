import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";

const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: false },
  { id: 2, description: "Socks", quantity: 12, packed: false },
  { id: 3, description: "Charger", quantity: 12, packed: true },
];

export default function App() {
  const [items, setItems] = useState(initialItems);

  function handleAddItems(item) {
    setItems((x) => [...x, item]);
  }

  function handleUpdateItem(item) {
    setItems((prev) => prev.map((x) => (x.id === item.id ? item : x)));
  }

  function handleDeleteItem(id) {
    setItems((x) => x.filter((x) => x.id !== id));
  }

  function handleClearItems() {
    const confirmed = window.confirm(
      "Are you sure you want to delete all items?",
    );
    if (confirmed) setItems([]);
  }
  return (
    <div className="App">
      <Logo></Logo>
      <Form onAddItems={handleAddItems}></Form>
      <PackingList
        items={items}
        onDeleteItem={handleDeleteItem}
        onHandleUpdateItem={handleUpdateItem}
        onHandleClearItems={handleClearItems}
      ></PackingList>
      <Stats items={items}></Stats>
    </div>
  );
}
