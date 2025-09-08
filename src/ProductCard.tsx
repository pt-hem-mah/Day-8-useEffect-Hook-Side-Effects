 
 import "./Card.css";

export interface Product {
  id: number;
  title: string;
  description: string;
  image: string;
  price: number;
}

type CardProps = {
  product: Product;
  
};


export default function ProductCard({ product }: CardProps) {
  return (
    <div
            key={product.id}
            className="card"
          >
            <img
              src={product.image}
              alt={product.title}
              style={{ width: "100%", height: "300px", objectFit: "contain" }}
            />
            <div style={{ padding: "16px" }}>
              <h3>{product.title}</h3>
              <p className="card-description">{product.description}</p>
              <p>
                <b>💲 {product.price}</b>
              </p>
              
            </div>
          </div>
  );
}