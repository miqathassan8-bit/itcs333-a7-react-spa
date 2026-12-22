// src/api.js
const API_BASE = '/api/items';

// Get all items
export async function fetchItems() {
  let response = await fetch(API_BASE);

  if (!response.ok) {
    throw new Error('Failed to load items');
  }

  let result = await response.json();
  // API may return an array or { data: [...] }
  return Array.isArray(result) ? result : result.data;
}

// Add a new item
export async function createItem(item) {
  let response = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item)
  });

  if (!response.ok) {
    throw new Error('Failed to add item');
  }

  return await response.json();
}