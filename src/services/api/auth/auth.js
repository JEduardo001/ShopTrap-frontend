import {apiUrl} from "../../../constants/apiUrl.js"

export const logIn = async (username, password) => {
    try {
        const response = await fetch(apiUrl + '/auth/login/'+username+"/"+password, {
        method: 'POST',
       
        });
    
        if (!response.ok) {
        throw new Error('Login failed');
        }
    
        const data = await response.json();
        return data; 
    } catch (error) {
        console.error('Error during login:', error);
        throw error;
    }
}