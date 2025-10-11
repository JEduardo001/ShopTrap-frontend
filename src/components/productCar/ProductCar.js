import React, { useState } from 'react';
import { ShoppingCart, Package, Plus, Minus } from 'lucide-react';
import styles from './ProductCar.module.css';
import { addProductToCart } from '../../services/api/shoppingCar/ShoppingCar.js';

function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(1);

  const addToCart = async () => {
    try {
      const response = await addProductToCart(product.id, 1, quantity);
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

  return (
    <div className={styles.container}>
      <img className={styles.image} src={product.image} alt={product.name} />
      <h3 className={styles.name}>
        <Package size={18} className={styles.icon} />
        {product.name}
      </h3>

      <p className={styles.price}>${product.price}</p>

      <div className={styles.quantityContainer}>
        <label htmlFor="quantity" className={styles.label}>Cantidad</label>
        <div className={styles.inputWrapper}>
          <button
            type="button"
            className={styles.qtyBtn}
            onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
          >
            <Minus size={16} />
          </button>

          <input
            id="quantity"
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className={styles.input}
          />

          <button
            type="button"
            className={styles.qtyBtn}
            onClick={() => setQuantity((prev) => prev + 1)}
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      <button className={styles.button} onClick={addToCart}>
        <ShoppingCart size={18} className={styles.cartIcon} /> Agregar al carrito
      </button>
    </div>
  );
}

export default ProductCard;
