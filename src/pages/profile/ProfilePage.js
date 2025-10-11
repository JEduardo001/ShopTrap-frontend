import React, { useState,useEffect } from "react";
import styles from "./Profile.module.css";
import {updateDataUser,fetchDataUserByApi} from "../../services/api/profile/Profile.js";

const Profile = () => {
  const [formData, setFormData] = useState({
    id: "1",
    username: "",
    name: "",
    surname: "",
   // password: "",
    email: "",
    birthday: "",   
  });

  useEffect(() => {
    getDataUser();
  },[])

  const getDataUser = async () => {
    //poner aqui tomar los datos de local storage, si no hay, regresar al login
    const response = await fetchDataUserByApi();
    if(response.codeStatus == 200){
      setFormData(response.data)
      return;
    }
    alert("Error al obtener los datos del usuario.");
  
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(!validateData()){
      alert("Por favor, complete todos los campos.");
      return;
    }

    const response = await updateDataUser(formData);
    if(response.codeStatus == 200){
      setFormData(response.data)
      alert("Perfil actualizado correctamente.");
      return;
    }
    alert("Ocurrió un problema al actualizar el perfil. Porfavor vuelve a intentarlo");
  };

  const validateData = () => {
    if (
      !formData.username?.trim() ||
      !formData.name?.trim() ||
      !formData.surname?.trim() ||
      !formData.email?.trim() ||
      !formData.birthday?.trim()
    ) {
      return false
    }
    return true;
  }

  return (
    <div className={styles.profileContainer}>
      <form className={styles.profileForm} onSubmit={handleSubmit}>
        <h2>Editar Perfil</h2>

        <label>Usuario</label>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Usuario"
          required
        />

        <label>Nombre</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Nombre"
          required
        />

        <label>Apellido</label>
        <input
          type="text"
          name="surname"
          value={formData.surname}
          onChange={handleChange}
          placeholder="Apellido"
          required
        />

        <label>Correo</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Correo electrónico"
          required
        />

     {/*    <label>Contraseña</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Contraseña"
          required
        /> */}

        <label>Fecha de Nacimiento</label>
        <input
          type="date"
          name="birthday"
          value={formData.birthday}
          onChange={handleChange}
          required
        />

        <button type="submit">Actualizar Perfil</button>
      </form>
    </div>
  );
};

export default Profile;
