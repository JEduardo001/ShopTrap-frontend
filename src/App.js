import React,{useContext} from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, AppContext } from './context/AppContext';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import Home from './pages/home/HomePage';
import Products from './pages/products/ProductsPage';
import Cart from './pages/cart/CartPage';
import Login from './pages/login/LoginPage';
import Register from './pages/register/RegisterPage';
import Profile from './pages/profile/ProfilePage';
import ShoppingCar from './pages/shoppingCar/ShoppingCarPage';

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AppContext);
  if(!user) return <Navigate to="/login"/>
  return children;
}

function App(){
  return(
    <AppProvider>
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/cart" element={<ProtectedRoute><Cart/></ProtectedRoute>}/>
        <Route path="/profile" element={<ProtectedRoute><Profile/></ProtectedRoute>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/shoppingCar" element={<ShoppingCar/>}/>
      </Routes>
      <Footer/>
    </AppProvider>
  )
}

export default App;
