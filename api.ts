import axios from 'axios';
const baseURL = import.meta.env.VITE_API_BASE_URL;
const api = axios.create({ baseURL });

export const getShows = async () => (await api.get('/shows')).data;
export const createShow = async (p) => (await api.post('/shows', p)).data;
export const getShow = async (id) => (await api.get('/shows/'+id)).data;
export const bookSeats = async (id, seats) => (await api.post(`/shows/${id}/book`, { seats })).data;
export default api;