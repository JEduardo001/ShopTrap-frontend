import React,{useContext} from 'react';
import { AppContext } from '../../context/AppContext';
import styles from './CarItem.module.css';

function CartItem({item}){
  const { removeFromCart } = useContext(AppContext);
  return(
    <div className={styles.container}>
      <h4 className={styles.name}>{item.name}</h4>
      <p className={styles.details}>${item.price} x {item.quantity}</p>
      <button className={styles.button} onClick={()=>removeFromCart(item.id)}>Remove</button>
    </div>
  )
}

export default CartItem;
