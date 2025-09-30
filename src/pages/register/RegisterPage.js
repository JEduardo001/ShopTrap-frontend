import React,{useState,useContext} from 'react';
import { AppContext } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import styles from './Register.module.css';

function Register(){
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const { register } = useContext(AppContext);
  const navigate = useNavigate();

  const handleSubmit=(e)=>{
    e.preventDefault();
    register(name,email,password);
    navigate('/profile');
  }

  return(
    <div className={styles.container}>
      <h2 className={styles.title}>Register</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input className={styles.input} type="text" value={name} onChange={e=>setName(e.target.value)} placeholder="Name" required/>
        <input className={styles.input} type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required/>
        <input className={styles.input} type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" required/>
        <button className={styles.button} type="submit">Register</button>
      </form>
    </div>
  )
}

export default Register;
