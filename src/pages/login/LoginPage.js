import React,{useState,useContext} from 'react';
import { AppContext } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import styles from './Login.module.css';

function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const { login } = useContext(AppContext);
  const navigate = useNavigate();

  const handleSubmit=(e)=>{
    e.preventDefault();
    login(email,password);
    navigate('/profile');
  }

  return(
    <div className={styles.container}>
      <h2 className={styles.title}>Login</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input className={styles.input} type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required/>
        <input className={styles.input} type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" required/>
        <button className={styles.button} type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login;
