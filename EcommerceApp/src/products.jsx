import {Link} from "react-router-dom";
import { useState,useEffect } from "react";
import products from "./productdata.js";
import Home from "./Home.jsx";
import About from "./about.jsx";
function Products(){
    const [products,setProducts]=useState([]);
    async function getdata(){
        const data = await fetch("http://localhost:3000/getproduct");
        const result = await data.json();
        console.log(result);
        setProducts(result);
    }
    useEffect(()=>{
        getdata();
    },[]);
    return(
    <div>
        <header>
      <h1>Welcome to our Website</h1>
</header>
      <div className="solo">
            <nav>
        <ul className="nav-menu">
        <li><a href="/">Home</a></li>
         <li><a href="cart"> Cart</a></li> 
        <li><a href="/Products"> Product</a></li>
        <li><a href="/About"> About</a></li>
      </ul>
      </nav>
      </div>
    <h2>Products</h2>
    {products.map((product)=>(
        <Link className="card"
        key={product._id} 
        to={`/Products/${product._id}`}>
            <div>
                <img src={product.image} alt={product.name} width="200"/>
                <h4>{product.name}</h4>
                <p>{product.price}</p>
             
            </div>
        </Link>
    ))}
    </div>
    );
}
export default Products;