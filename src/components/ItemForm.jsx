// src/components/ItemForm.jsx
import { useState } from 'react';

export default function ItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    // Validation: name must not be empty
    if (!name.trim()) {
      setError('Name is required');
      return;
    }

    try {
      setError('');
      await onAdd({ name: name.trim() });
      setName('');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="item-name">Name</label>
      <input
        id="item-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Add</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}