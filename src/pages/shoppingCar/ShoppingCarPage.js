import React, { useState, useEffect } from "react";
import styles from "./ShoppingCar.module.css";
import {
  ShoppingCart,
  Trash2,
  CreditCard,
  Package,
} from "lucide-react";
import {
  fetchProductsFromShoppingCar,
  deleteCarProduct,
  buyProductsShoppingCar,
} from "../../services/api/shoppingCar/ShoppingCar.js";

function ShoppingCarPage() {
  const [cart, setCart] = useState({});
  const [productsCar, setProductsCar] = useState([]);

  useEffect(() => {
    fetchProductsCar();
  }, []);

  const fetchProductsCar = async () => {
    const response = await fetchProductsFromShoppingCar(1);
    if (response && response.codeStatus === 200) {
      setCart(response.data);
      setProductsCar(response.data.products);
      return;
    }
    alert("Error al traer los productos del carrito, por favor intente nuevamente.");
  };

  const buyProducts = async () => {
    const response = await buyProductsShoppingCar(1);
    if (response && response.codeStatus === 200) {
      fetchProductsCar();
      alert("Productos comprados exitosamente.");
      return;
    }
    alert("Ocurrió un problema al comprar los productos. " + response.message);
  };

  const handleRemove = async (idCarProduct) => {
    const response = await deleteCarProduct(1, idCarProduct);
    if (response && response.codeStatus === 200) {
      fetchProductsCar();
      alert("Producto eliminado del carrito.");
      return;
    }
    if (response && response.codeStatus === 404) {
      alert("No se encontró el producto para eliminarlo del carrito.");
      return;
    }
    alert("Error al eliminar el producto del carrito, por favor intente nuevamente.");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        <ShoppingCart size={28} className={styles.icon} /> Shopping Cart
      </h1>

      <div className={styles.cartList}>
        {productsCar.length === 0 ? (
          <p className={styles.emptyMessage}>Tu carrito está vacío</p>
        ) : (
          productsCar.map((p) => (
            <div key={p.id} className={styles.cartItem}>
              <img className={styles.productImage} src={p.image} alt={p.name} />

              <div className={styles.productInfo}>
                <span className={styles.productName}>{p.product.name}</span>
                <span className={styles.productPrice}>${p.product.price}</span>
                <span className={styles.productQuantity}>
                  <Package size={16} /> Cantidad: {p.amount}
                </span>
              </div>

              <button
                className={styles.removeButton}
                onClick={() => handleRemove(p.id)}
              >
                <Trash2 size={16} /> Eliminar
              </button>
            </div>
          ))
        )}
      </div>

      {productsCar.length > 0 && (
        <div className={styles.checkoutSection}>
          <span className={styles.totalLabel}>
            Total: <strong>${cart.totalPrice}</strong>
          </span>
          <button className={styles.checkoutButton} onClick={buyProducts}>
            <CreditCard size={18} /> Checkout
          </button>
        </div>
      )}
    </div>
  );
}

export default ShoppingCarPage;
