import React, { useEffect, useState } from 'react';
import logo from './logo.svg';
import './App.css';
import ProductCard, { Product } from './ProductCard';

 
function App() 
{

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=25")
      .then((res) => res.json())
      .then((data: Product[]) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>🛒 Product Feed</h1>

      <div style={{ display: "flex", flexWrap: "wrap" }}>

     
      {loading ? (
        <p>Loading...</p>
      ) : (
        
        products.map((product) => (
          <ProductCard
          product={product}
           
        />
        ))
      )}
       </div>
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  border: "none",
  background: "#f0f0f0",
  padding: "8px 12px",
  borderRadius: "6px",
  cursor: "pointer",
};
export default App;
