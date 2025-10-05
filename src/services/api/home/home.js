import {apiUrl} from "../../../constants/apiUrl.js";

export const fetchProducts = async () => {
    try {
        const response = await fetch(`${apiUrl}/product/getAll?page=0&size=10`);
        if (!response.ok) {
        throw new Error("Network response was not ok");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
    }
}

export const fetchCategories = async () => {
    try {
        const response = await fetch(`${apiUrl}/categories/getAll`);
        if (!response.ok) {
        throw new Error("Network response was not ok");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching categories:", error);
        throw error;
    }
}

