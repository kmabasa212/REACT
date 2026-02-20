import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import type { Product } from "../types/product";

export default function ProductSearch() {
  const [query, setQuery] = useState("");
  const [list, setList] = useState<Product[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.length > 1) {
      fetch(`https://dummyjson.com/products/search?q=${query}&limit=5`)
        .then(res => res.json())
        .then(data => setList(data.products));
    } else {
      setList([]);
    }
  }, [query]);

  return (
    <div style={{ position: "relative" }}>
      <input 
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
        placeholder="Type to search..." 
      />
      <button onClick={() => navigate(`/search?q=${query}`)} disabled={!query.trim()}>
        Search
      </button>

      {list.length > 0 && (
        <div style={{ border: "1px solid #ccc", position: "absolute", background: "white", width: "100%", zIndex: 10 }}>
          {list.map(p => (
            <div key={p.id} style={{ padding: "5px" }}>
              <Link to={`/products/${p.id}`} onClick={() => setList([])}>{p.title}</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}