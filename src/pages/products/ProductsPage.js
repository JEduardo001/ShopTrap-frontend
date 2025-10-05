import React,{useState, useEffect} from 'react';
import ProductCard from '../../components/productCar/ProductCar';
import styles from './Products.module.css';
import {fetchProducts,fetchCategories} from '../../services/api/home/home.js';
import Modal from '../../components/modal/Modal.js';

function Products(){
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({
    category: '',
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
    const { name, value, type, checked } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const applyFilters = () => {
    let filtered = [...products];

    if (filters.category) {
      filtered = filtered.filter(p => p.category?.toLowerCase() === filters.category.toLowerCase());
    }

    if (filters.price) {
      filtered = filtered.filter(p => p.price <= parseFloat(filters.price));
    }

    if (filters.discount) {
      filtered = filtered.filter(p => p.discount === true);
    }

    setFilteredProducts(filtered);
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

      <h2 className={styles.title}>Mejorar Busqueda</h2>

      {/* FILTROS */}
      <div className={styles.filters}>
        <select name="category" value={filters.category} onChange={handleFilterChange}>
          <option value="">Todas las categorías</option>
          {
            categories.map(cat => (
              <option key={cat.id} value={cat.name.toLowerCase()}>{cat.name}</option>
            ))
          }
        
        </select>

        <input 
          type="number" 
          name="price" 
          value={filters.price} 
          placeholder="Precio máximo" 
          onChange={handleFilterChange} 
        />

        <label>
          <input 
            type="checkbox" 
            name="discount" 
            checked={filters.discount} 
            onChange={handleFilterChange} 
          />
          Con descuento
        </label>

        <button onClick={applyFilters}>Aplicar</button>
      </div>

      {/* PRODUCTOS */}
      <div className={styles.container}>
        {filteredProducts.length === 0 ? (
          <p>No hay productos</p>
        ) : (
          filteredProducts.map(p => <ProductCard key={p.id} product={p}/>)
        )}
      </div>
    </div>
  )
}

export default Products;
