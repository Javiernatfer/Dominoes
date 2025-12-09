"use client";
import { useState } from "react";

export default function Dominoes() {
  const defaultData = [
    [1, 2],
    [1, 1],
    [4, 1],
    [3, 3],
    [6, 1]
  ];

  const [cards, setCards] = useState(defaultData);
  const [removeTotal, setRemoveTotal] = useState("");

  // Count double numbers
  const countDoubles = () => cards.filter(c => c[0] === c[1]).length;

  // Asc
  const sortAsc = () => {
    const sorted = [...cards].sort((a, b) => {
      const totalA = a[0] + a[1];
      const totalB = b[0] + b[1];
      if (totalA === totalB) return a[0] - b[0];
      return totalA - totalB;
    });
    setCards(sorted);
  };

  // Desc
  const sortDesc = () => {
    const sorted = [...cards].sort((a, b) => {
      const totalA = a[0] + a[1];
      const totalB = b[0] + b[1];
      if (totalA === totalB) return b[0] - a[0];
      return totalB - totalA;
    });
    setCards(sorted);
  };

  // Remove duplicates
  const removeDuplicates = () => {
    const unique: any[] = [];
    cards.forEach(card => {
      const normalized = [...card].sort().join("-");
      if (!unique.some(u => [...u].sort().join("-") === normalized)) {
        unique.push(card);
      }
    });
    setCards(unique);
  };

  // Flip cards
  const flipCards = () => {
    setCards(cards.map(c => [c[1], c[0]]));
  };

  // Remove by total number
  const removeByTotal = () => {
    if (removeTotal === "") return;
    const filtered = cards.filter(c => c[0] + c[1] !== Number(removeTotal));
    setCards(filtered);
    setRemoveTotal("");
  };

  // Reset to default data
  const resetData = () => setCards(defaultData);

  return (
    <main style={{ padding: 20 }}>
      <h1>🎲 Domino Manager</h1>

      {/* Show cards */}
      <h2>Domino Cards:</h2>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {cards.map((c, i) => (
          <div
            key={i}
            style={{
              padding: "10px 15px",
              border: "1px solid #000",
              borderRadius: 8,
              fontSize: 18
            }}
          >
            [{c[0]}, {c[1]}]
          </div>
        ))}
      </div>

      {/* Doubles */}
      <p style={{ marginTop: 10 }}>
        <strong>Double Numbers:</strong> {countDoubles()}
      </p>

      {/* Actions */}
      <div style={{ marginTop: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button onClick={sortAsc}>Sort ASC</button>
        <button onClick={sortDesc}>Sort DESC</button>
        <button onClick={removeDuplicates}>Remove Duplicates</button>
        <button onClick={flipCards}>Flip Cards</button>
      </div>

      {/* Remove by total */}
      <div style={{ marginTop: 20 }}>
        <input
          type="number"
          placeholder="Remove by total..."
          value={removeTotal}
          onChange={(e) => setRemoveTotal(e.target.value)}
        />
        <button onClick={removeByTotal}>Remove</button>
      </div>

      {/* Reset */}
      <div style={{ marginTop: 20 }}>
        <button onClick={resetData}>Reset Data</button>
      </div>
    </main>
  );
}
