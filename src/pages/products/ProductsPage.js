import React,{useState, useEffect} from 'react';
import ProductCard from '../../components/productCar/ProductCar';
import styles from './Products.module.css';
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

      <h2 className={styles.title}>Mejorar Busqueda</h2>

      {/* FILTROS */}
      <div className={styles.filters}>
        <select name="idCategory" value={filters.idCategory} onChange={handleFilterChange}>
          <option value="">Todas las categorías</option>
          {
            categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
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
