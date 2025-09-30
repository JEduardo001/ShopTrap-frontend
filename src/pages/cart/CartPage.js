import React,{useContext} from 'react';
import { AppContext } from '../../context/AppContext';
import CartItem from '../../components/carItem/CarItem';
import styles from './Cart.module.css';


function CartPage(){
  const { cart } = useContext(AppContext);
  const total = cart.reduce((a,b)=>a+b.price*b.quantity,0);
  return(
    <div className={styles.container}>
      <h2 className={styles.title}>Cart</h2>
      <div className={styles.cart_items}>
        {cart.length===0 ? <p className={styles.empty}>Cart is empty</p> : cart.map(i=><CartItem key={i.id} item={i}/>)}
      </div>
      <h3 className={styles.total}>Total: ${total}</h3>
    </div>
  )
}

export default CartPage;
