// src/App.jsx
import { useEffect, useState } from 'react';
import { fetchItems, createItem } from './api';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import ItemForm from './components/ItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  // Load items from the API
  async function loadItems() {
    try {
      setError(null);
      let data = await fetchItems();
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Run once when the page loads
  useEffect(() => {
    loadItems();
  }, []);

  // Add item, then show it in the list
  async function handleAdd(item) {
    let created = await createItem(item);
    setItems((prev) => [...prev, created]);
  }

  if (loading) {
    return <p role="status">Loading...</p>;
  }

  if (error) {
    return <p role="alert">Error: {error}</p>;
  }

  if (selected) {
    return <ItemDetail item={selected} onBack={() => setSelected(null)} />;
  }

  return (
    <main>
      <h1>Items</h1>
      <ItemList items={items} onSelect={setSelected} />
      <ItemForm onAdd={handleAdd} />
    </main>
  );
}