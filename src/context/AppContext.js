import { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem('user'));
    if (savedUser) setUser(savedUser);
    const fakeProducts = [
      { id:1,name:'Producto 1',price:50,image:'/assets/p1.jpg'},
      { id:2,name:'Producto 2',price:80,image:'/assets/p2.jpg'},
      { id:3,name:'Producto 3',price:120,image:'/assets/p3.jpg'}
    ];
    setProducts(fakeProducts);
  }, []);

  const login = (email,password)=>{
    const u = {id:1,name:'Eduardo',email};
    setUser(u);
    localStorage.setItem('user',JSON.stringify(u));
  }

  const register = (name,email,password)=>{
    const u = {id:Date.now(),name,email};
    setUser(u);
    localStorage.setItem('user',JSON.stringify(u));
  }

  const logout = ()=>{
    setUser(null);
    localStorage.removeItem('user');
  }

  const addToCart = (product)=>{
    setCart(prev=>{
      const exists = prev.find(p=>p.id===product.id);
      if(exists) return prev.map(p=>p.id===product.id?{...p,quantity:p.quantity+1}:p);
      return [...prev,{...product,quantity:1}];
    })
  }

  const removeFromCart = (id)=>{
    setCart(prev=>prev.filter(p=>p.id!==id))
  }

  return (
    <AppContext.Provider value={{user,login,register,logout,cart,addToCart,removeFromCart,products}}>
      {children}
    </AppContext.Provider>
  )
}
