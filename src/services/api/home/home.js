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
    }
}

export const fetchCategories = async () => {
    try {
        const response = await fetch(`${apiUrl}/category/getAll`);
        if (!response.ok) {
        throw new Error("Network response was not ok");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching categories:", error);
    }
}

export const fetchProductsFiltered = async (filters) => {
    try {
        const response = await fetch(`${apiUrl}/product/getFiltered?page=0&size=5`,{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(filters),
        });
        if (!response.ok) {
        throw new Error("Network response was not ok");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching filtered products:", error);
    }
}
