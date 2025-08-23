import axios from "axios";
import { type FormData } from "../components/AddUser";

const API_BASE_URL = "http://localhost:8080/employee";

export const addUser = async (data: FormData) => {
  return axios.post(`${API_BASE_URL}/addEmp`, data);
};

export const getAllUsers = () => {
  return axios.get(`${API_BASE_URL}/`);
};

export const deleteUser = async (id: number) => {
  return axios.delete(`${API_BASE_URL}/${id}`);
};

export const getUserById = (id: number) => {
  return axios.get(`${API_BASE_URL}/${id}`);
};

export const updateUser = (id: number, data: FormData) => {
  return axios.put(`${API_BASE_URL}/updateEmp/${id}`, data);
};

