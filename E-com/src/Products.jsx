import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useState } from "react";
import "./Products.css"
function Products() {
const [products, setProduct] = useState([]);
async function getData(){
  const data = await fetch("http://localhost:3000/products")
  const result = await data.json()
  console.log(result);
  setProduct(result);
}
useEffect(()=>{
  getData();  
},[]);
  return (
    <div>
      <h1>My E-Commerce</h1>
      <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/Products">Products</a></li>
          <li><a href="/About">About</a></li>
          <li><a href="/Contact">Contact</a></li> 
        </ul>
      <h2>Products Page</h2>

      {products.map((product) => (
        <Link
          key={product._id}
          to={`/Products/${product._id}`}
        >
          <div>
            <img src={product.image}
              alt={product.name}
              width="200"
            />

            <h3>{product.name}</h3>

            <p>₹{product.price}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default Products;