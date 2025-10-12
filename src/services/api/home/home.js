import {apiUrl} from "../../../constants/apiUrl.js";
import {getToken} from "../../localStorage/index.js";

export const fetchProducts = async () => {
    try {
        const token = getToken();
        const response = await fetch(`${apiUrl}/product/getAll?page=0&size=10`, {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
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

export const fetchCategories = async () => {
    try {
        const token = getToken();
        console.log("token",token);
        const response = await fetch(`${apiUrl}/category/getAll`,{
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        });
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
        const token = getToken();
        const response = await fetch(`${apiUrl}/product/getFiltered?page=0&size=5`,{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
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
