import React, { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { Trash2 } from "lucide-react";
import styles from "./CarItem.module.css";

function CartItem({ item }) {
  const { removeFromCart } = useContext(AppContext);

  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <h4 className={styles.name}>{item.name}</h4>
        <p className={styles.details}>
          ${item.price} <span className={styles.quantity}>× {item.quantity}</span>
        </p>
      </div>

      <button
        className={styles.removeBtn}
        onClick={() => removeFromCart(item.id)}
      >
        <Trash2 size={18} />
        <span>Eliminar</span>
      </button>
    </div>
  );
}

export default CartItem;
