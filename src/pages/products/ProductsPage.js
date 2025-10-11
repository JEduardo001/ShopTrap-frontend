import React,{useState, useEffect} from 'react';
import ProductCard from '../../components/productCar/ProductCar';
import styles from './Products.module.css';
import { Filter, Tag, DollarSign, Percent } from 'lucide-react';

import {fetchProducts,fetchCategories,fetchProductsFiltered} from '../../services/api/home/home.js';
import Modal from '../../components/modal/Modal.js';

function Products(){
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({
    idCategory: 'null',
    price: '',
    discount: false,
  });
   
  useEffect(() => {
    getCategories()
    getProducts()
  },[])

  const getProducts = async () => {
    try {
      const products = await fetchProducts();
      setProducts(products.data.content);
    } catch (error) {
      console.error("Error fetching products:", error);
      setIsModalOpen(true);
    }
  }

  const getCategories = async () => {
    try {
      const categories = await fetchCategories();
      setCategories(categories.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
      setIsModalOpen(true);
    }
  }

  const handleFilterChange = (e) => {
    var { name, value, type, checked } = e.target;
  
    setFilters(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };


  const applyFilters = async () => {
    if(filters.idCategory === ""){
      getProducts()
      return
    }
    try {
      const productsFiltered = await fetchProductsFiltered(filters);
      console.log("productsFiltered",productsFiltered);
      setProducts(productsFiltered.data);
    } catch (error) {
      console.error("Error fetching filtered products:", error);
      alert("Error al filtrar los productos, por favor intente nuevamente.");
    }
  };

  return(
    <div>
      {isModalOpen && (
        <Modal 
          title={"Problema al cargar"} 
          text={"Ocurrió un error al traer los productos"} 
          onClose={setIsModalOpen}
          onAction={setIsModalOpen} 
          actionText={"Cerrar"}
        />
      )}

    <div className={styles.wrapper}>
      <h2 className={styles.title}>
        <Filter size={22} className={styles.icon} />
        Mejorar Búsqueda
      </h2>

      <div className={styles.filters}>
        <div className={styles.field}>
          <Tag size={18} className={styles.fieldIcon} />
          <select
            name="idCategory"
            value={filters.idCategory}
            onChange={handleFilterChange}
            className={styles.select}
          >
            <option value="">Todas las categorías</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <DollarSign size={18} className={styles.fieldIcon} />
          <input
            type="number"
            name="price"
            value={filters.price}
            placeholder="Precio máximo"
            onChange={handleFilterChange}
            className={styles.input}
          />
        </div>

        <label className={styles.checkbox}>
          <input
            type="checkbox"
            name="discount"
            checked={filters.discount}
            onChange={handleFilterChange}
          />
          Con descuento
        </label>

        <button className={styles.button} onClick={applyFilters}>
          Aplicar
        </button>
      </div>
    </div>

      {/* PRODUCTOS */}
      <div className={styles.container}>
        {products.length === 0 ? (
          <p>No hay productos</p>
        ) : (
          products.map(p => <ProductCard key={p.id} product={p}/>)
        )}
      </div>
    </div>
  )
}

export default Products;
