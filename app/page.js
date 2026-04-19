'use client';

import { useState } from 'react';

function Header({ title }) {
  return <h1 style={{ color: '#6366f1', fontFamily: 'Arial' }}>{title ? title : 'Default title'}</h1>;
}

export default function HomePage() {
  const [names, setNames] = useState(['Ada Lovelace', 'Grace Hopper', 'Margaret Hamilton']);
  const [likes, setLikes] = useState(0);
  const [input, setInput] = useState('');

  function handleLike() {
    setLikes(likes + 1);
  }

  function handleUnlike() {
    if (likes > 0) setLikes(likes - 1);
  }

  function handleAddName() {
    if (input.trim()) {
      setNames([...names, input]);
      setInput('');
    }
  }

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'Arial' }}>
      <Header title="Develop. Preview. Ship." />

      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a name..."
        style={{ padding: '8px', marginRight: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
      />
      <button onClick={handleAddName} style={{ padding: '8px 12px', background: '#6366f1', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        Add
      </button>

      <br /><br />

      <button onClick={handleLike} style={{ marginRight: '8px', fontSize: '18px', cursor: 'pointer' }}>
        ❤️ Like ({likes})
      </button>
      <button onClick={handleUnlike} style={{ fontSize: '18px', cursor: 'pointer' }}>
        👎 Unlike
      </button>
    </div>
  );
}