import React, { useEffect,useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

function Home(){
  return(
    <div className={styles.container}>
      <h1 className={styles.title}>Welcome to MinimalShop</h1>
      <Link to="/products" className={styles.link}>Shop Now</Link>
    </div>
  )
}

export default Home;
