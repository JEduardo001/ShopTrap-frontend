import React, { useState, useEffect } from 'react';
import styles from './ShoppingCar.module.css';
import {fetchProductsFromShoppingCar,deleteCarProduct,buyProductsShoppingCar} from '../../services/api/shoppingCar/ShoppingCar.js';


function ShoppingCarPage() {
  const [cart, setCart] = useState({});


  const [productsCar, setProductsCar] = useState([]);
  
    useEffect(() => {
      fetchProductsCar()
    },[])
  
    const fetchProductsCar = async () => {
        const response = await fetchProductsFromShoppingCar(1);
        if (response && response.codeStatus === 200) {
            setCart(response.data)
            setProductsCar(response.data.products)
            return
        } 
        alert("Error al traer los productos del carrito, por favor intente nuevamente.");
    }

  const buyProducts = async () => {
    const response = await buyProductsShoppingCar(1);
    console.log("response",response)
    if (response && response.codeStatus === 200) {
        fetchProductsCar();
        alert("productos comprados");
        return 
    }
    // no se encontro el carrito, producto, no hay stock, ocurrio un error
    alert("Ocurrió un problema al comprar los productos, por favor intente nuevamente." + response.message);
    
  };

  const handleRemove = async (idCarProduct) => {
    const response = await deleteCarProduct(1,idCarProduct);

    if (response && response.codeStatus === 200) {
        fetchProductsCar();
        alert("Producto eliminado del carrito.");
        return 
    }

    if (response && response.codeStatus === 404) {
        alert("No se encontró el producto para eliminarlo del carrito");
        return 
    }
    alert("Error al eliminar el producto del carrito, por favor intente nuevamente.");

  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Shopping Cart</h1>
      <div className={styles.cartList}>
        {
        productsCar.length === 0 ? <p className={styles.emptyMessage}>Tu carrito está vacío</p>
        :
        productsCar.map(p => (
          <div key={p.id} className={styles.cartItem}>
            <img className={styles.productImage} src={p.image} alt={p.name} />
            <div className={styles.productInfo}>
              <span className={styles.productName}>{p.product.name}</span>
              <span className={styles.productPrice}>${p.product.price}</span>
              <span className={styles.productName}>Cantidad a comprar</span>
              <span className={styles.productName}>{p.amount}</span>

            </div>
            <br></br>
            <span className={styles.productName}>Cambiar Cantidad</span>

            <div className={styles.cartControls}>
             
              <button className={styles.removeButton} onClick={() => handleRemove(p.id)}>Eliminar Producto</button>
            </div>
          </div>
        ))}
      </div>
      {productsCar.length > 0 && (
        <div className={styles.checkoutSection}>
          <span className={styles.totalLabel}>Total:</span>
          <button className={styles.checkoutButton} onClick={() => buyProducts()}>Checkout</button>
        </div>
      )}
    </div>
  );
}

export default ShoppingCarPage;
