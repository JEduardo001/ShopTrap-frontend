import {apiUrl} from "../../../constants/apiUrl.js";
import {getToken} from "../../localStorage/index.js";

export const updateDataUser = async (formData) => {
    try{
        const token = getToken();
        const response = await fetch(`${apiUrl}/user/update`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify(formData),
        });
        const data = await response.json();
        console.log(data);
        return data;
    }catch(error){
        console.log("Error updating user data:", error);
    }
}

export const fetchDataUserByApi = async () => {
    try{
        const token = getToken();
        const response = await fetch(`${apiUrl}/user/get/1`,{
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
        });
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }
        const data = await response.json();
        return data;
    }catch(error){
        console.log("Error fetching user data:", error);
    }
}