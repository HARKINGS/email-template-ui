import axios from "axios";

const client_id = "demo_client";
const client_secret = "uXkiM2LY10C4SNjMKdVs7Pk7LcVKkHL3";
const keycloak_host = "http://localhost:8080";
const api_host = "http://localhost:8081";
const realm_name = "demo";

const apiClient = axios.create({
  baseURL: api_host,

  headers: {
    "Content-Type": "application/json",
  },
});

export const createEmailTemplate = (templateData) => {
  return apiClient.post("/mail/create", templateData);
};

export const sendEmailTemplate = (sendMailInfo) => {
  return apiClient.post("/mail/send", sendMailInfo);
};

export const getEmailById = (id) => apiClient.get(`/mail/${id}`);

export const getAllEmailTemplates = () => apiClient.get("/mail");

export const updateEmailTemplate = (id, templateData) => {
  return apiClient.put(`/mail/${id}`, templateData);
};

export const deleteEmailTemplate = (id) => apiClient.delete(`/mail/${id}`);

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      throw new Error("Access token is required for this request");
    }
    config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

const authClient = axios.create({
  baseURL: keycloak_host,

  headers: {
    "Content-Type": "application/x-www-form-urlencoded",
  },
});

export const login = (username, password) => {
  const params = new URLSearchParams();
  params.append("username", username);
  params.append("password", password);
  params.append("grant_type", "password");
  params.append("client_id", client_id);
  params.append("client_secret", client_secret); // Thay bằng client_secret thực tế

  return authClient.post(
    `/realms/${realm_name}/protocol/openid-connect/token`,
    params
  );
};

export const logout = () => {
  const params = new URLSearchParams();
  params.append("client_id", client_id);
  params.append("client_secret", client_secret);
  params.append("refresh_token", localStorage.getItem("refresh_token"));

  return authClient
    .post(`/realms/${realm_name}/protocol/openid-connect/logout`, params)
    .finally(() => {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
    });
};

export default { apiClient, authClient };
