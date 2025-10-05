import React,{useContext} from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import styles from './Header.module.css';

function Header(){
  const { user, logout, cart } = useContext(AppContext);
  return(
    <header className={styles.container}>
      <Link to="/" className={styles.logo}>MinimalShop</Link>
      <nav className={styles.nav}>
        <Link to="/products" className={styles.navLink}>Products</Link>
        {user && <Link to="/cart" className={styles.navLink}>Cart({cart.length})</Link>}
        {user ? <>
          <Link to="/profile" className={styles.navLink}>{user.name}</Link>
          <button className={styles.button} onClick={logout}>Logout</button>
        </> : <>
          <Link to="/login" className={styles.navLink}>Login</Link>
          <Link to="/register" className={styles.navLink}>Register</Link>
        </>}
        <Link to="/shoppingCar" className={styles.navLink}>Shopping Car</Link>

      </nav>
    </header>
  )
}

export default Header;
