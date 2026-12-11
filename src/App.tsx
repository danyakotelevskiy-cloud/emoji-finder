import { useState } from 'react';
import './App.css';

interface EmojiItem {
  id: number;
  symbol: string;
  title: string;
  keywords: string;
}

const EMOJI_LIST: EmojiItem[] = [
  {
    id: 1,
    symbol: '💯',
    title: '100',
    keywords: 'Hundred, points, symbol, wow, win, perfect, parties',
  },
  {
    id: 2,
    symbol: '🔢',
    title: '1234',
    keywords: 'input symbol for numbers symbol',
  },
  {
    id: 3,
    symbol: '🔢',
    title: '1234',
    keywords: 'input symbol for numbers symbol',
  },
];

export function App() {
  const [query, setQuery] = useState('');

  const filtered = EMOJI_LIST.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return true;
    }
    return (
      item.title.toLowerCase().includes(q) ||
      item.keywords.toLowerCase().includes(q)
    );
  });

  return (
    <div className="page">
      <header className="hero">
        <h1 className="hero-title">Emoji Finder</h1>
        <p className="hero-subtitle">Find emoji by keywords</p>
      </header>

      <main className="main">
        <div className="search-wrap">
          <input
            type="text"
            className="search-input"
            placeholder="Placeholder"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Find emoji by keywords"
          />
        </div>

        <section className="cards-grid">
          {filtered.map((item) => (
            <article key={item.id} className="card">
              <div className="card-symbol">{item.symbol}</div>
              <h2 className="card-title">{item.title}</h2>
              <p className="card-keywords">{item.keywords}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
