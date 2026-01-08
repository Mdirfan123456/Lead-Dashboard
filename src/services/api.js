import axios from "axios";

const API = axios.create({
  baseURL: "https://695f5b8e7f037703a8137c36.mockapi.io",
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;
