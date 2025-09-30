import React,{useContext} from 'react';
import { AppContext } from '../../context/AppContext';
import styles from './Profile.module.css';

function Profile(){
  const { user } = useContext(AppContext);
  return(
    <div className={styles.container}>
      <h2 className={styles.title}>Profile</h2>
      <p className={styles.info}>Name: {user.name}</p>
      <p className={styles.info}>Email: {user.email}</p>
    </div>
  )
}

export default Profile;
