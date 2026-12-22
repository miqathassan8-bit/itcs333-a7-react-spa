// src/components/ItemDetail.jsx
export default function ItemDetail({ item, onBack }) {
  // Show every field except the name
  const fields = Object.entries(item).filter(([key]) => key !== 'name');

  return (
    <section aria-label="Item details">
      <button type="button" onClick={onBack}>Back</button>
      <h2>{item.name}</h2>
      <ul>
        {fields.map(([key, value]) => (
          <li key={key}>
            {key}: {String(value)}
          </li>
        ))}
      </ul>
    </section>
  );
}