import { useState, useEffect } from "react";
import Header from "./Header";
import AddItem from "./AddItem";
import SearchItem from "./SearchItem";
import Content from "./Content";
import Footer from "./Footer";

function App() {
  const API_URL = "http://localhost:4000/items";

  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");
  const [search, setSearch] = useState("");

  // READ
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setItems(data);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    fetchItems();
  }, []);

  // CREATE
  const handleAdd = async () => {
    if (!newItem.trim()) return;
    const item = { name: newItem, checked: false };
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });
      const savedItem = await res.json();
      setItems([...items, savedItem]);
      setNewItem("");
    } catch (err) {
      console.error(err);
    }
  };

  // UPDATE
  const handleCheck = async (id) => {
    const item = items.find((i) => i.id === id);
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ checked: !item.checked }),
      });
      const updatedItem = await res.json();
      setItems(items.map((i) => (i.id === id ? updatedItem : i)));
    } catch (err) {
      console.error(err);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setItems(items.filter((i) => i.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <Header />
      <AddItem
        newItem={newItem}
        setNewItem={setNewItem}
        handleAdd={handleAdd}
      />
      <SearchItem search={search} setSearch={setSearch} />
      <Content
        items={items.filter((i) =>
          i.name.toLowerCase().includes(search.toLowerCase())
        )}
        handleCheck={handleCheck}
        handleDelete={handleDelete}
      />
      <Footer length={items.length} />
    </div>
  );
}

export default App;
