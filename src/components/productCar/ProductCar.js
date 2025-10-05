import React,{useContext,useState, useEffect} from 'react';
import { AppContext } from '../../context/AppContext.js';
import styles from './ProductCar.module.css';
import Modal from '../modal/Modal.js';
import {addProductToCart} from '../../services/api/shoppingCar/ShoppingCar.js';

function ProductCard({product}){
  //const { addToCart } = useContext(AppContext);
  const [quantity, setQuantity] = useState(1);

  const addToCart = async () => {
    try {
      const response = await addProductToCart(product.id,1,quantity);
      if (response && response.codeStatus === 200) {
        console.log("Producto agregado al carrito");
      } else {
        alert("Error al agregar al carrito, por favor intente nuevamente.");
      }
    } catch (error) {
      console.error("Error al agregar al carrito:", error);
      alert("Error al agregar al carrito");
    }
  };
  
  

  return(
    <div className={styles.container}>
    <img className={styles.image} src={product.image} alt={product.name}/>
    <h3 className={styles.name}>{product.name}</h3>
    <p className={styles.price}>${product.price}</p>
    <p className={styles.price}>Cantidad</p>

    <input 
      type="number" 
      min="1" 
      defaultValue="1" 
      className={styles.name} 
      onChange={(e) => setQuantity(e.target.value)} 
    />
    <br></br>
    <button className={styles.button} onClick={() => addToCart(product, quantity)}>Add to Cart</button>
  </div>
  
  )
}

export default ProductCard;
