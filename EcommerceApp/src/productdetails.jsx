import { useParams } from "react-router-dom";
import products from "./productdata";
import './product.css'
function ProductDetails(){
    const {id}=useParams();

    const product=products.find((p)=> p._id===id);
    if(!product){
        return<h2>Product Not Found</h2>
    }
    return(
        
        <div>
            <nav>
        <ul className="nav-menu">
        <li><a href="/">Home</a></li>
         <li><a href="cart"> Cart</a></li> 
        <li><a href="/Products"> Product</a></li>
        <li><a href="/About"> About</a></li>
      </ul>
      </nav>
      <div className="text">
     
            <h2>{product.name}</h2>
             <div className="container">
            <img src={product.image} alt={product.name} width="200"/>
             </div>
            <p>{product.Description}</p>
            <h3>{product.price}</h3>
               <button>Add to cart</button>
       
        </div>
        </div> 
    )
}
export default ProductDetails;