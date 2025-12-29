import axios from "axios";
const root = 'http://localhost:3000';
// api đăng nhập
export const authLogin = axios.create({
    baseURL:`${root}/auth/login`,
    timeout: 10000,// 10s timeout
    headers: {
        "Content-Type": "application/json",  // Đảm bảo gửi JSON
      },
});
// product
export const apiProduct = axios.create({
    baseURL:`${root}/products`,
    timeout: 10000,// 10s timeout
    headers: {
        "Content-Type": "application/json",  // Đảm bảo gửi JSON
      },
});
// categories
export const apiCategory = axios.create({
    baseURL:`${root}/categories`,
    timeout: 10000,// 10s timeout
    headers: {
        "Content-Type": "application/json",  // Đảm bảo gửi JSON
      },
});
// staff
export const apiStaff = axios.create({
    baseURL:`${root}/staff`,
    timeout: 10000,// 10s timeout
    headers: {
        "Content-Type": "application/json",  // Đảm bảo gửi JSON
      },
});
// branch
export const apiBranch = axios.create({
    baseURL:`${root}/branches`,
    timeout: 10000,// 10s timeout
    headers: {
        "Content-Type": "application/json",  // Đảm bảo gửi JSON
      },
});
//topping
export const apiTopping = axios.create({
    baseURL:`${root}/toppings`,
    timeout: 10000,// 10s timeout
    headers: {
        "Content-Type": "application/json",  // Đảm bảo gửi JSON
      },
});
// refresh token cấp token mới
export const refreshToken = axios.create({
    baseURL:`${root}/auth/refresh`,
    timeout: 10000,// 10s timeout
    headers: {
        "Content-Type": "application/json",  // Đảm bảo gửi JSON
      },
});
// order
export const apiOrder = axios.create({
    baseURL:`${root}/order`,
    timeout: 10000,// 10s timeout
    headers: {
        "Content-Type": "application/json",  // Đảm bảo gửi JSON
      },
});