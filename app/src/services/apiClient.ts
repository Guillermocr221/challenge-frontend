import axios from "axios";

export const apiClient = axios.create({
  baseURL: "https://api.kambista.com/v1",
  timeout: 10_000,
});
