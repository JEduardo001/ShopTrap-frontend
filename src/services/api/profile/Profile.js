import {apiUrl} from "../../../constants/apiUrl.js";

export const updateDataUser = async (formData) => {
    try{
        const response = await fetch(`${apiUrl}/user/update`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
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
        const response = await fetch(`${apiUrl}/user/get/1`);
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }
        const data = await response.json();
        return data;
    }catch(error){
        console.log("Error fetching user data:", error);
    }
}