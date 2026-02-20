import { useState } from "react";

export function ProductForm() {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const handleInput = (val: string) => {
    setTitle(val);
    
    if (val.length > 0 && val.length < 3) {
      setError("Title is too short (min 3 chars)");
    } else {
      setError("");
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("https://dummyjson.com/products/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    });
    alert("Success! Product added.");
    setTitle("");
  };

  return (
    <form onSubmit={handleAdd} style={{ marginBottom: "20px" }}>
      <input 
        value={title} 
        onChange={(e) => handleInput(e.target.value)} 
        placeholder="Enter product title..."
      />
      
      {error && <p style={{ color: "red", fontSize: "12px", margin: "5px 0" }}>{error}</p>}
      
      <button type="submit" disabled={!!error || title.length === 0}>
        Save Product
      </button>
    </form>
  );
}