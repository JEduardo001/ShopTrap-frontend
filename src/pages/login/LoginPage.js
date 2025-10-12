import React,{useState,useContext} from 'react';
import { AppContext } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import styles from './Login.module.css';
import  {logIn} from "../../services/api/auth/auth.js"

function Login(){
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const { login } = useContext(AppContext);
  const navigate = useNavigate();

  const handleSubmit = async (e)=>{
    e.preventDefault();
    //login(email,password);
    const response = await logIn(username,password)
    console.log("response",response);
    if(response.codeStatus == 200){
      localStorage.setItem('token',response.token);
      navigate('/products');
      return
    }
    if(response.codeStatus == 401){
      alert("Usuario o contraseña incorrectos")
      return
    }
    alert("Ocurrió un problema al iniciar sesión " )
  }

  return(
    <div className={styles.container}>
      <h2 className={styles.title}>Login</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input className={styles.input} type="username" value={username} onChange={e=>setUsername(e.target.value)} placeholder="username" required/>
        <input className={styles.input} type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" required/>
        <button className={styles.button} type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login;
