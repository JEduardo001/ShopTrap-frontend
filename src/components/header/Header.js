import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { ShoppingCart, User, LogIn, LogOut, Store, UserPlus } from 'lucide-react';
import styles from './Header.module.css';

function Header() {
  const { user, logout, cart } = useContext(AppContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className={styles.container}>
      <Link to="/" className={styles.logo}>🛍️ MinimalShop</Link>

      <nav className={styles.nav}>
        <Link to="/products" className={styles.navLink}>
          <Store size={18} /> Productos
        </Link>

        {user ? (
          <>
            <Link to="/profile" className={styles.navLink}>
              <User size={18} /> Mi Perfil
            </Link>

            <button onClick={handleLogout} className={styles.button}>
              <LogOut size={18} /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/register" className={styles.navLink}>
              <UserPlus size={18} /> Registro
            </Link>
            <Link to="/login" className={styles.navLink}>
              <LogIn size={18} /> Login
            </Link>
          </>
        )}

        <Link to="/shoppingCar" className={styles.cartLink}>
          <ShoppingCart size={20} />
          {cart && cart.length > 0 && (
            <span className={styles.cartBadge}>{cart.length}</span>
          )}
        </Link>
      </nav>
    </header>
  );
}

export default Header;
