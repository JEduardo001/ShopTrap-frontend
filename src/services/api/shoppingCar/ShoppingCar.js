import {apiUrl} from "../../../constants/apiUrl.js";

export const addProductToCart = async (idProduct,idShoppingCar,amountProduct) => {
    try {
        
        const response = await fetch(`${apiUrl}/shoppingCar/addProductCar/${idProduct}/${idShoppingCar}?amountProduct=${amountProduct}`,{
            method: "POST"
        });
        if (!response.ok) {
        throw new Error("Network response was not ok");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching products:", error);
      
    }
}

export const deleteCarProduct = async (idShoppingCar,idCarProduct) => {
    try {
        const response = await fetch(`${apiUrl}/shoppingCar/deleteProductCar/${idShoppingCar}/${idCarProduct}`,{
            method: "DELETE"
        });
     
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error deleting product cart shopping:", error);
    }
}

export const buyProductsShoppingCar = async (idShoppingCar) => {
    try {
        
        const response = await fetch(`${apiUrl}/shoppingCar/buyProducts/${idShoppingCar}`,{
            method: "POST"
        });
       
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error buying products cart shopping:", error);
      
    }
}

export const fetchProductsFromShoppingCar = async (idShoppingCar) => {
    try {
        
        const response = await fetch(`${apiUrl}/shoppingCar/getCart/${idShoppingCar}`);
        if (!response.ok) {
        throw new Error("Network response was not ok");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching products cart shopping:", error);
      
    }
}