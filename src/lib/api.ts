import axios, { AxiosRequestHeaders } from "axios";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para adicionar headers de autenticação se necessário
api.interceptors.request.use(
  (config) => {
    // Aqui você pode adicionar tokens de autenticação
    // const token = localStorage.getItem('token')
    // if (token) {
    // Para adicionar o campo x-client-id no header, basta setar diretamente em config.headers:
    const token = "4a2d7176-3f9d-43da-9a7f-e97d08f54744";
    if (!config.headers) {
      config.headers = {} as AxiosRequestHeaders;
    }
    config.headers["x-client-id"] = token;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;
