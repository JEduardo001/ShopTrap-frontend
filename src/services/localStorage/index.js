export const getToken = () => {
    const token = localStorage.getItem('token');
    if(!token){
        console.log("no hay token");
        window.location.replace('../../pages/login/loginPage.js');
    }
    return token
}

export const setToken = (token) => {
    localStorage.setItem('token', token);
}