import React,{useContext} from 'react';
import { AppContext } from '../../context/AppContext';
import ProductCard from '../../components/productCar/ProductCar';
import styles from './Products.module.css';

function Products(){
  const { products } = useContext(AppContext);
  return(
    <div className={styles.container}>
      {products.map(p=><ProductCard key={p.id} product={p}/>)}
    </div>
  )
}

export default Products;
