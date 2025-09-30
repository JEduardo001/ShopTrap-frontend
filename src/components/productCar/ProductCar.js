import React,{useContext} from 'react';
import { AppContext } from '../../context/AppContext';
import styles from './ProductCar.module.css';

function ProductCard({product}){
  const { addToCart } = useContext(AppContext);
  return(
    <div className={styles.container}>
      <img className={styles.image} src={product.image} alt={product.name}/>
      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.price}>${product.price}</p>
      <button className={styles.button} onClick={()=>addToCart(product)}>Add to Cart</button>
    </div>
  )
}

export default ProductCard;
