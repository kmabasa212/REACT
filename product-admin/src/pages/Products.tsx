import { useFetch } from "../hooks/useFetch";
import type { ProductResponse } from "../types/product"; 
import ProductSearch from "../components/ProductSearch";
import { ProductForm } from "../components/ProductForm";

export function Products() {
  const { data, isLoading, hasError, error, retry } = useFetch<ProductResponse>("https://dummyjson.com/products?limit=10");

  const handleDelete = async (id: number) => {
    await fetch(`https://dummyjson.com/products/${id}`, { method: "DELETE" });
    alert("Deleted product " + id);
  };

  if (isLoading) return <p>Loading...</p>;
  if (hasError) return (<div><p>Error: {error}</p><button onClick={retry}>Retry</button></div>);

  return (
    <div>
      <h1>Product Admin</h1>
      <ProductSearch />
      <h3>Add New Product</h3>
      <ProductForm /> 
      
      <h3>Product List</h3>
      {data?.products.map((p) => (
        <div key={p.id} style={{ border: "1px solid #ddd", padding: "10px", marginBottom: "10px" }}>
          <h4>{p.title}</h4>
          <button onClick={() => handleDelete(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}