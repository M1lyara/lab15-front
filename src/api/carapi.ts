import axios, { AxiosRequestConfig } from 'axios';
import { Car, CarEntry, CarResponse } from '../types';

const API_URL = (
  import.meta.env.VITE_API_URL || 'https://backend-lab15.onrender.com'
).replace(/\/+$/, '');

const normalizeApiUrl = (url: string): string => {
  try {
    const parsed = new URL(url);
    return `${API_URL}${parsed.pathname}${parsed.search}`;
  } catch {
    return url;
  }
};

const getAxiosConfig = (): AxiosRequestConfig => {
  const token = sessionStorage.getItem('jwt');
  return {
    headers: {
      ...(token ? { Authorization: token } : {}),
      'Content-Type': 'application/json',
    },
  };
};

export const getCars = async (): Promise<CarResponse[]> => {
  const response = await axios.get(`${API_URL}/api/cars`, getAxiosConfig());
  return response.data._embedded?.cars ?? [];
};

export const deleteCar = async (link: string): Promise<CarResponse> => {
  const response = await axios.delete(normalizeApiUrl(link), getAxiosConfig());
  return response.data;
};

export const addCar = async (car: Car): Promise<CarResponse> => {
  const response = await axios.post(`${API_URL}/api/cars`, car, getAxiosConfig());
  return response.data;
};

export const updateCar = async (carEntry: CarEntry): Promise<CarResponse> => {
  const response = await axios.put(
    normalizeApiUrl(carEntry.url),
    carEntry.car,
    getAxiosConfig()
  );
  return response.data;
};