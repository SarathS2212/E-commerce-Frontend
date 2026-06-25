import {useParams} from "react-router-dom";
import Products from "./ProductsData.js";
import { useEffect } from "react";
import {useState} from "react";
function ProductDetails() {
    const [products, setProduct] = useState([]);
    async function getData(){
      const data = await fetch("http://localhost:3000/products")
      const result = await data.json()
      setProduct(result);
    }
    useEffect(()=>{
      getData();  
    },[]);
    const { id } = useParams();
    const product = products.find((p) => p._id === id);
    if(!product) {
        return <div>Product not found</div>;
    }
    return(
        <div className="Solo">
            <nav>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/Products">Products</a></li>
                    <li><a href="/About">About</a></li>
                </ul>
            </nav>
            <h2>{product.name}</h2>
            <img src={product.image} alt={product.name} width="200" />
            <p>Price: ₹{product.price}</p>
            <h3>{product.description}</h3>
        </div>
    )
}
export default ProductDetails;